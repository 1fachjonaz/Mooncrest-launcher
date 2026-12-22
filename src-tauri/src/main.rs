// No console window next to the app in release builds.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::{AppHandle, Manager};

/// Starting the launcher again brings the running window to the front.
fn focus_main_window(app: &AppHandle) {
    let Some(window) = app.get_webview_window("main") else {
        eprintln!("The main window does not exist.");
        return;
    };
    for result in [window.unminimize(), window.show(), window.set_focus()] {
        if let Err(error) = result {
            eprintln!("The main window could not be focused: {error}");
        }
    }
}

fn main() {
    tauri::Builder::default()
        // Must be the first plugin, so a second instance exits right away.
        .plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| {
            focus_main_window(app)
        }))
        // Links are opened explicitly by the UI, which can then show errors.
        .plugin(
            tauri_plugin_opener::Builder::new()
                .open_js_links_on_click(false)
                .build(),
        )
        .run(tauri::generate_context!())
        .expect("the launcher could not be started");
}
