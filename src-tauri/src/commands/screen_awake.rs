use keepawake::Builder;
use std::sync::Mutex;

#[derive(Default)]
pub struct ScreenAwakeState(pub Mutex<Option<keepawake::KeepAwake>>);

#[tauri::command]
pub fn set_keep_screen_awake(
    state: tauri::State<'_, ScreenAwakeState>,
    enabled: bool,
) -> Result<(), String> {
    let mut guard = state.0.lock().map_err(|error| error.to_string())?;

    if enabled {
        if guard.is_none() {
            let keep_awake = Builder::default()
                .display(true)
                .idle(true)
                .reason("Pomodoro timer is running")
                .app_name("Pomint")
                .app_reverse_domain("com.khangta.pomint")
                .create()
                .map_err(|error| error.to_string())?;
            *guard = Some(keep_awake);
        }
    } else {
        *guard = None;
    }

    Ok(())
}
