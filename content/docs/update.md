# Auto Update

Works for apps installed from GitHub Releases or with the one-line installer. Apps built from source do not update.

| Step | Behavior |
| --- | --- |
| Check | At launch and every 6 hours, the app checks the latest GitHub release. On a network error it tries again next time. |
| Download | A newer version for this OS is downloaded in the background and checked against `SHA256SUMS` of the same release. A mismatch is discarded and shown on screen. |
| Install | The new version replaces the app when the last window closes. While a download waits, a button in the top bar installs it and restarts right away. |
| Target | macOS replaces the whole `.app`. Windows and Linux replace the executable. |
| No write access | If the app folder is not writable, the install is skipped and shown at the next launch. The next version tries again. |
| macOS Downloads | An app running from the download folder cannot update. Move it to “Applications” first. |
| Storage | One downloaded version sits in the `update` folder next to the database and is removed after the install. |
| Two instances | Only one instance downloads and installs, ordered by `update.lock`. |

Turn it off in “Settings” › “General” › “Updates”. Turning it off removes the downloaded version and stops all checks. The running version appears at the bottom left of “Settings”.
