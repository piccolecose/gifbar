import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const conf = read("../src-tauri/tauri.conf.json");
const capability = read("../src-tauri/capabilities/default.json");

describe("webview security config", () => {
  const csp = conf.app.security.csp;

  it("blocks plugins, base tag rewrites and form posts", () => {
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("base-uri 'none'");
    expect(csp).toContain("form-action 'none'");
  });

  it("does not let the page connect to GitHub, because the updater runs in Rust", () => {
    expect(csp).not.toMatch(/github/);
  });

  it("grants the page only the permissions it calls", () => {
    expect(capability.permissions).toEqual([
      "core:default",
      "clipboard-manager:allow-write-text",
      "core:window:allow-hide",
      "updater:default",
    ]);
  });
});
