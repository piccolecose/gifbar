describe("dismiss", () => {
  it("hides the window after a GIF is copied", async () => {
    await browser.waitUntil(async () => (await $$(".gif-item")).length > 0);
    await (await $$(".gif-item"))[0].click();
    await browser.waitUntil(
      async () =>
        !(await browser.execute(() => window.__TAURI__.window.getCurrentWindow().isVisible())),
    );
  });
});
