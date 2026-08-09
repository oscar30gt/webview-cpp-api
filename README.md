# webview-cpp-api

webview-cpp is a simple C++ library for creating web-based GUIs. This project provides a TypeScript API for apps built over webview-cpp, allowing developers to easily communicate with the C++ backend from the frontend.

## Installation

Install the package via npm, pnpm, or yarn:

```bash
#npm
npm install webview-cpp-api

#pnpm
pnpm add webview-cpp-api

#yarn
yarn add webview-cpp-api
```

## Usage

The library exposes a single namespace, `api`, which contains all the available utilities you can import into your project.

```typescript
import * as Webview from "webview-cpp/api";
```

## API

### Events

Events can be dispatched from both the frontend and backend and received from both sides at the same time.
The frontend api provides an equivalent to the backend WebviewWindow methods.

|            | Dispatch an event | Subscribe to an event |
| ---------- | ----------------- | --------------------- |
| C++        | `Window::emit()`  | `Window::on()`        |
| JavaScript | `dispatch()`      | `listen()`            |

### Bindings

Bindings allow you to expose C++ functions to the frontend, enabling direct calls from JavaScript to C++ (unidirectional).

#### Bind a C++ function to the frontend:

```cpp
int timesTwo(int arg) {
    return arg * 2;
}

window.bind("timesTwo", timesTwo);
```

#### Call the bound function from the frontend:

```typescript
import { invoke } from "webview-cpp/api";

invoke<number>("timesTwo", 5).then((result) => {
    console.log(result); // Output: 10
});
```

### Window State

The frontend API also provides a way to set and query the window state.

#### Setters:

```typescript
import * as Webview from "webview-cpp/api";

Webview.setWindowTitle("My App");
Webview.minimizeWindow();
Webview.maximizeWindow();
Webview.restoreWindow();
Webview.closeWindow();
Webview.hideWindow();
Webview.showWindow();
Webview.setWindowResizable(true);
Webview.setWindowAlwaysOnTop(true);;
Webview.setWindowSize(1024, 768);
Webview.setWindowMinSize(800, 600);
Webview.setWindowMaxSize(1920, 1080);
Webview.moveWindowTo(100, 100);
Webview.moveWindowBy(50, 50);
```

#### Getters:

```typescript
import * as Webview from "webview-cpp/api";

const { width, height } = await Webview.getWindowSize();
const { x, y } = await Webview.getWindowPosition();
const isResizable = await Webview.isWindowResizable();
const isAlwaysOnTop = await Webview.isWindowAlwaysOnTop();
const isMaximized = await Webview.isWindowMaximized();
const isMinimized = await Webview.isWindowMinimized();
const isRestored = await Webview.isWindowRestored();
const isHidden = await Webview.isWindowHidden();
```

## License

[MIT](LICENSE)