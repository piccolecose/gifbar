# Updates (#320)

The release workflow publishes a signed `latest.json` to each GitHub release. The app checks that feed once on launch and again whenever "Check for updates…" is picked from the tray menu. There is no polling.

When a newer version exists, a banner at the top of the window reads "GifBar x.y.z is available" with an "Install & restart" button. The button downloads the update, verifies its signature, installs it and restarts the app.
A manual check with nothing new shows "You're up to date" for 3 seconds. A launch check with nothing new shows nothing.
Any failure from the check, the install or the restart shows in the banner as "Update failed: …".

On Linux the AppImage replaces itself. `tauri-plugin-updater` 2.14.1 (the version in `Cargo.lock`) also installs `.deb` updates by running `dpkg -i` through `pkexec`, falling back to `zenity` or `kdialog` with `sudo`, then `sudo` in a terminal. The feed has a `linux-x86_64-deb` entry, so `.deb` installs use the same button and need no link to the release page. The user sees a password prompt.
