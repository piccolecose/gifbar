# Tray popup placement and dismissal (#316)

On macOS and Windows a left click on the tray icon opens the window under the icon, centred on it and clamped to the monitor's work area. When the icon is in the bottom half of the monitor (a Windows taskbar), the window opens above it.

On Linux, and whenever the window opens without an icon position (the "Open GifBar" menu item), the window opens at the top-right of the current monitor's work area, which already excludes the panel.
Linux starts under XWayland (`GDK_BACKEND=x11` when the variable is unset) because Wayland compositors ignore `set_position`. Fractional display scaling can make an XWayland window look slightly blurry.

The window hides when it loses focus, when Escape is pressed, and 400ms after a GIF is copied (including the link fallback).
A tray click within 300ms of a blur-hide keeps the window closed, so the click that dismisses the popup does not reopen it.

On Linux the clipboard holds a file list (`text/uri-list`) so chat apps attach the animated GIF. Each write replaces the previous one, so only that flavour is offered, and plain-text targets receive the file path instead of the URL.
