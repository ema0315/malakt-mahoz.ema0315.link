# Auto Update

Works for apps installed from GitHub Releases or with the one-line installer.

| Step | Behavior |
| --- | --- |
| Check | At launch and every 6 hours, the app checks the latest GitHub release. On a network error it tries again next time. |
| Download | A newer version for this OS is downloaded in the background and checked against `SHA256SUMS` of the same release. A mismatch is discarded and shown on screen. |
| Install | The new version replaces the app after you close the main window, marked with ★ in its header, and the app quits. |
| Scope | The whole `.app` on macOS, the executable on Windows and Linux. The terminal edition `malakt` updates with it. |
| Write access | The app folder must be writable. |
| macOS | Move the app to “Applications” first. |
| Storage | One downloaded version sits in the `update` folder next to the database and is removed after the install. |

Turning it off in “Settings” › “General” › “Updates” deletes the downloaded version and stops all checks.
