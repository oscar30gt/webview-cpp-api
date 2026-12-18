# Changelog

Last updated: Dec 18, 2026

# 1.2.0

- `invoke()` rejects when the native binding throws, or when the binding does not exist (it used to stay pending).
- Added `focusWindow`, `centerWindow`, `setWindowFullscreen` and `isWindowFullscreen`.
- Exported the `BindingResult` type.
- Requires webview-cpp with async bindings (`bind()` resolving with the plain value).

# 1.1.0

- Updated overall implementation to match the new C++ API

# 1.0.4

- Updated package.json to include `dist` on the exports path instead of pointing to the root of the package.

# 1.0.3

- Fixed installation command on README.md.
- Updated README.md to reflect the new import path on 1.0.2.
- Fixed default exports on package.json

# 1.0.2

- Import path flattened from `/api` to `./`. (`import "webview-cpp"`)

# 1.0.1

- Added repository information to `package.json` file.

# 1.0.0 - _Initial Release_

- Added event dispatching and listening system (`dispatch`, `listen`)
- Added function binding system to expose C++ functions to the frontend (`invoke`)
- Added window management functions to control the webview window (`setWindowTitle`, `minimizeWindow`, `maximizeWindow`, `restoreWindow`, `closeWindow`, `hideWindow`, `showWindow`, `setWindowResizable`, `setWindowAlwaysOnTop`, `setWindowSize`, `setWindowMinSize`, `setWindowMaxSize`, `moveWindowTo`, `moveWindowBy`, `getWindowSize`, `getWindowPosition`, `isWindowResizable`, `isWindowAlwaysOnTop`, `isWindowMaximized`, `isWindowMinimized`, `isWindowRestored`, `isWindowHidden`).

---