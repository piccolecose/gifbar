use std::{
    sync::Mutex,
    time::{Duration, Instant},
};
use tauri::{
    image::Image,
    menu::{MenuBuilder, MenuItemBuilder},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    Emitter, Manager,
};
use tauri_plugin_autostart::MacosLauncher;

mod clipboard;
mod placement;

use placement::popup_position;

/// How long after a blur-hide a tray click still counts as the click that
/// caused the blur.
const BLUR_CLICK_WINDOW: Duration = Duration::from_millis(300);

#[derive(Default)]
struct LastBlurHide(Mutex<Option<Instant>>);

fn show_main_window(
    app: &tauri::AppHandle,
    window: &tauri::WebviewWindow,
    icon: Option<tauri::Rect>,
) {
    let scale = window.scale_factor().unwrap_or(1.0);
    let icon = icon.map(|rect| {
        let position = rect.position.to_physical::<i32>(scale);
        let size = rect.size.to_physical::<i32>(scale);
        (position.x, position.y, size.width, size.height)
    });
    let anchor = icon
        .map(|(x, y, w, h)| (x + w / 2, y + h / 2))
        .or_else(|| window.outer_position().ok().map(|p| (p.x, p.y)));
    let monitor = anchor
        .and_then(|(x, y)| app.monitor_from_point(x as f64, y as f64).ok().flatten())
        .or_else(|| window.current_monitor().ok().flatten())
        .or_else(|| app.primary_monitor().ok().flatten());

    if let (Some(monitor), Ok(size)) = (monitor, window.outer_size()) {
        let area = monitor.work_area();
        let work_area = (
            area.position.x,
            area.position.y,
            area.size.width as i32,
            area.size.height as i32,
        );
        let (x, y) = popup_position(icon, (size.width as i32, size.height as i32), work_area);
        let _ = window.set_position(tauri::PhysicalPosition::new(x, y));
    }
    let _ = window.show();
    let _ = window.set_focus();
}

fn toggle_main_window(app: &tauri::AppHandle, icon: Option<tauri::Rect>) {
    if let Some(window) = app.get_webview_window("main") {
        if window.is_visible().unwrap_or(false) {
            let _ = window.hide();
        } else {
            show_main_window(app, &window, icon);
        }
    }
}

#[tauri::command]
fn restart(app: tauri::AppHandle) {
    app.restart()
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    // Wayland compositors ignore set_position; XWayland honours it.
    #[cfg(target_os = "linux")]
    if std::env::var_os("GDK_BACKEND").is_none() {
        std::env::set_var("GDK_BACKEND", "x11");
    }

    tauri::Builder::default()
        .manage(LastBlurHide::default())
        .on_window_event(|window, event| {
            if window.label() == "main" {
                if let tauri::WindowEvent::Focused(false) = event {
                    let _ = window.hide();
                    *window.state::<LastBlurHide>().0.lock().unwrap() = Some(Instant::now());
                }
            }
        })
        .plugin(tauri_plugin_clipboard_manager::init())
        .plugin(tauri_plugin_autostart::init(
            MacosLauncher::LaunchAgent,
            Some(vec![]),
        ))
        .plugin(tauri_plugin_updater::Builder::new().build())
        .invoke_handler(tauri::generate_handler![clipboard::copy_gif, restart])
        .setup(|app| {
            // Hide from dock — this is a menu-bar-only app
            #[cfg(target_os = "macos")]
            {
                app.set_activation_policy(tauri::ActivationPolicy::Accessory);
            }

            // Build the right-click context menu
            let toggle = MenuItemBuilder::new("Open GifBar")
                .id("toggle")
                .build(app)?;
            let check_updates = MenuItemBuilder::new("Check for updates…")
                .id("check-updates")
                .build(app)?;
            let quit = MenuItemBuilder::new("Quit GifBar").id("quit").build(app)?;

            let menu = MenuBuilder::new(app)
                .item(&toggle)
                .item(&check_updates)
                .item(&quit)
                .build()?;

            // Build the tray icon using the icon embedded at compile time
            let tray_icon = Image::from_bytes(include_bytes!("../icons/tray-icon.png"))?;
            let _tray = TrayIconBuilder::new()
                .icon_templated(tray_icon)
                .menu(&menu)
                .show_menu_on_left_click(false)
                .on_menu_event(|app, event| match event.id().as_ref() {
                    "toggle" => toggle_main_window(app, None),
                    "check-updates" => {
                        if let Some(window) = app.get_webview_window("main") {
                            show_main_window(app, &window, None);
                        }
                        let _ = app.emit("check-updates", ());
                    }
                    "quit" => {
                        app.exit(0);
                    }
                    _ => {}
                })
                .on_tray_icon_event(|tray, event| {
                    if let TrayIconEvent::Click {
                        button: MouseButton::Left,
                        button_state: MouseButtonState::Up,
                        rect,
                        ..
                    } = event
                    {
                        let app = tray.app_handle();
                        // ponytail: the click that closes the popup blurs it first, then lands
                        // here as a toggle that would reopen it; a timestamp is enough to tell
                        // those apart.
                        let blurred_at = *app.state::<LastBlurHide>().0.lock().unwrap();
                        if blurred_at.is_some_and(|at| at.elapsed() < BLUR_CLICK_WINDOW) {
                            return;
                        }
                        toggle_main_window(app, Some(rect));
                    }
                })
                .build(app)?;

            // Hide the window initially — user clicks tray to open
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.hide();
            }

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running GifBar");
}
