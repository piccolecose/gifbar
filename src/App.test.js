import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/svelte";
import App from "./App.svelte";
import { trending, search } from "./lib/gif-api.js";
import { invoke } from "@tauri-apps/api/core";
import { writeText } from "@tauri-apps/plugin-clipboard-manager";
import { check } from "@tauri-apps/plugin-updater";

vi.mock("./lib/gif-api.js", () => ({
  trending: vi.fn(),
  search: vi.fn(),
}));

vi.mock("@tauri-apps/api/core", () => ({
  invoke: vi.fn(() => Promise.resolve()),
}));

vi.mock("@tauri-apps/plugin-clipboard-manager", () => ({
  writeText: vi.fn(() => Promise.resolve()),
}));

const { hide, listeners } = vi.hoisted(() => ({ hide: vi.fn(), listeners: {} }));

vi.mock("@tauri-apps/plugin-updater", () => ({
  check: vi.fn(),
}));

vi.mock("@tauri-apps/api/event", () => ({
  listen: vi.fn((event, handler) => {
    listeners[event] = handler;
    return Promise.resolve(() => {});
  }),
}));

vi.mock("@tauri-apps/api/window", () => ({
  getCurrentWindow: () => ({ hide }),
}));

const gif = (id) => ({
  id,
  title: `Gif ${id}`,
  preview: `https://example.com/p/${id}.gif`,
  original: `https://example.com/o/${id}.gif`,
  source: "giphy",
});

beforeEach(() => {
  vi.clearAllMocks();
  check.mockResolvedValue(null);
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("App", () => {
  it("shows trending GIFs on load", async () => {
    trending.mockResolvedValue([gif("a"), gif("b")]);
    render(App);

    expect(await screen.findAllByRole("img")).toHaveLength(2);
    expect(trending).toHaveBeenCalledTimes(1);
  });

  it("shows an error message when trending fails", async () => {
    trending.mockRejectedValue(new Error("down"));
    render(App);

    expect(await screen.findByText(/Couldn't reach the GIF service/)).toBeInTheDocument();
  });

  it("shows the empty state when there are no results", async () => {
    trending.mockResolvedValue([]);
    render(App);

    expect(await screen.findByText(/No GIFs found/)).toBeInTheDocument();
  });

  it("searches when the user presses Enter", async () => {
    trending.mockResolvedValue([gif("a")]);
    search.mockResolvedValue([gif("c")]);
    render(App);
    await screen.findAllByRole("img");

    const input = screen.getByPlaceholderText("Search for GIFs...");
    await fireEvent.input(input, { target: { value: "cats" } });
    await fireEvent.keyDown(input, { key: "Enter" });

    await waitFor(() => expect(search).toHaveBeenCalledWith("cats"));
    const imgs = await screen.findAllByRole("img");
    expect(imgs[0]).toHaveAttribute("src", "https://example.com/p/c.gif");
  });

  it("shows Copied! after a copy, then hides the window and clears it", async () => {
    trending.mockResolvedValue([gif("a")]);
    render(App);

    await fireEvent.click(await screen.findByRole("img"));
    expect(await screen.findByText("Copied!")).toBeInTheDocument();
    expect(hide).not.toHaveBeenCalled();

    await waitFor(() => expect(hide).toHaveBeenCalledTimes(1));
    await waitFor(() => expect(screen.queryByText("Copied!")).not.toBeInTheDocument());
  });

  it("still hides the window when the copy falls back to the link", async () => {
    trending.mockResolvedValue([gif("a")]);
    invoke.mockRejectedValueOnce(new Error("no clipboard"));
    render(App);

    await fireEvent.click(await screen.findByRole("img"));

    await waitFor(() => expect(hide).toHaveBeenCalledTimes(1));
    expect(writeText).toHaveBeenCalledWith("https://example.com/o/a.gif");
  });

  it("hides the window when Escape is pressed", async () => {
    trending.mockResolvedValue([gif("a")]);
    render(App);
    await screen.findByRole("img");

    await fireEvent.keyDown(window, { key: "Escape" });

    expect(hide).toHaveBeenCalledTimes(1);
  });
  it("keeps the newest search results when an older search finishes last", async () => {
    trending.mockResolvedValue([gif("a")]);
    let resolveSlow;
    search.mockImplementationOnce(() => new Promise((r) => (resolveSlow = r)));
    search.mockResolvedValueOnce([gif("new")]);
    render(App);
    await screen.findAllByRole("img");

    const input = screen.getByPlaceholderText("Search for GIFs...");
    await fireEvent.input(input, { target: { value: "old" } });
    await fireEvent.keyDown(input, { key: "Enter" });
    await fireEvent.input(input, { target: { value: "new" } });
    await fireEvent.keyDown(input, { key: "Enter" });
    await waitFor(() =>
      expect(screen.getAllByRole("img")[0]).toHaveAttribute("src", "https://example.com/p/new.gif"),
    );

    resolveSlow([gif("old")]);
    await new Promise((r) => setTimeout(r, 20));

    expect(screen.getAllByRole("img")[0]).toHaveAttribute("src", "https://example.com/p/new.gif");
  });

  it("restarts the Copied! timer when a second GIF is copied", async () => {
    trending.mockResolvedValue([gif("a"), gif("b")]);
    render(App);
    const imgs = await screen.findAllByRole("img");

    vi.useFakeTimers();
    try {
      await fireEvent.click(imgs[0]);
      await vi.advanceTimersByTimeAsync(300);
      await fireEvent.click(imgs[1]);
      await vi.advanceTimersByTimeAsync(300);

      expect(screen.getByText("Copied!")).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("App updates", () => {
  beforeEach(() => {
    trending.mockResolvedValue([]);
  });

  const update = (overrides = {}) => ({
    version: "9.9.9",
    downloadAndInstall: vi.fn(() => Promise.resolve()),
    ...overrides,
  });

  it("shows a banner when an update is available", async () => {
    check.mockResolvedValue(update());
    render(App);

    expect(await screen.findByText("GifBar 9.9.9 is available")).toBeInTheDocument();
  });

  it("downloads and installs the update, then restarts", async () => {
    const available = update();
    check.mockResolvedValue(available);
    render(App);

    await fireEvent.click(await screen.findByRole("button", { name: "Install & restart" }));

    await waitFor(() => expect(invoke).toHaveBeenCalledWith("restart"));
    expect(available.downloadAndInstall.mock.invocationCallOrder[0]).toBeLessThan(
      invoke.mock.invocationCallOrder[0],
    );
  });

  it("shows no banner on launch when there is no update", async () => {
    render(App);
    await waitFor(() => expect(check).toHaveBeenCalledTimes(1));
    await new Promise((r) => setTimeout(r, 0));

    expect(screen.queryByText("You're up to date")).not.toBeInTheDocument();
    expect(screen.queryByText(/is available/)).not.toBeInTheDocument();
  });

  it("says you're up to date for 3 seconds after a manual check", async () => {
    render(App);
    await waitFor(() => expect(listeners["check-updates"]).toBeTypeOf("function"));

    vi.useFakeTimers();
    try {
      listeners["check-updates"]();
      await vi.advanceTimersByTimeAsync(0);
      expect(screen.getByText("You're up to date")).toBeInTheDocument();

      await vi.advanceTimersByTimeAsync(3000);
      expect(screen.queryByText("You're up to date")).not.toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("shows the error when the check fails", async () => {
    check.mockRejectedValue(new Error("feed unreachable"));
    render(App);

    expect(await screen.findByText(/feed unreachable/)).toBeInTheDocument();
  });

  it("shows the error and does not restart when the install fails", async () => {
    check.mockResolvedValue(
      update({ downloadAndInstall: vi.fn(() => Promise.reject(new Error("bad signature"))) }),
    );
    render(App);

    await fireEvent.click(await screen.findByRole("button", { name: "Install & restart" }));

    expect(await screen.findByText(/bad signature/)).toBeInTheDocument();
    expect(invoke).not.toHaveBeenCalledWith("restart");
  });
});
