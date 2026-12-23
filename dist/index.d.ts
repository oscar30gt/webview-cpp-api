/**
 * Registers a listener for a specific event.
 *
 * @param eventName Name of the event to listen for.
 * @param callback Function to call when the event is received.
 * @returns A function to unsubscribe the listener.
 */
declare function listen<T>(eventName: string, callback: (detail: T) => void): () => void;

/**
 * Asynchronously invokes a native binding function and returns its result.
 *
 * @param bindingName Name of the native binding function to invoke.
 * @param args Arguments to pass to the native binding function.
 * @returns A promise that resolves to the result of the native binding function, or rejects with
 * the error thrown by it (or if the binding does not exist).
 */
declare function invoke<T = unknown>(bindingName: string, ...args: unknown[]): Promise<T>;

/**
 * Sets the title of the window this webview is running in.
 */
declare function setWindowTitle(title: string): Promise<void>;
/**
 * Minimizes the window this webview is running in.
 */
declare function minimizeWindow(): Promise<void>;
/**
 * Maximizes the window this webview is running in.
 */
declare function maximizeWindow(): Promise<void>;
/**
 * Restores (not maximized nor minimized) the window this webview is running in.
 */
declare function restoreWindow(): Promise<void>;
/**
 * Closes the window this webview is running in.
 */
declare function closeWindow(): Promise<void>;
/**
 * Shows the window this webview is running in.
 */
declare function showWindow(): Promise<void>;
/**
 * Hides the window this webview is running in.
 */
declare function hideWindow(): Promise<void>;
/**
 * Makes the window this webview is running in resizable or not resizable.
 * @param resizable Whether the window should be resizable or not.
 */
declare function setWindowResizable(resizable: boolean): Promise<void>;
/**
 * Sets the window this webview is running in to be always on top or not.
 * @param alwaysOnTop Whether the window should be always on top or not.
 */
declare function setWindowAlwaysOnTop(alwaysOnTop: boolean): Promise<void>;
/**
 * Sets the size of the window this webview is running in.
 * @param width The width of the window.
 * @param height The height of the window.
 */
declare function setWindowSize(width: number, height: number): Promise<void>;
/**
 * Sets the minimum size of the window this webview is running in.
 * @param width The minimum width of the window.
 * @param height The minimum height of the window.
 */
declare function setWindowMinSize(width: number, height: number): Promise<void>;
/**
 * Sets the maximum size of the window this webview is running in.
 * @param width The maximum width of the window.
 * @param height The maximum height of the window.
 */
declare function setWindowMaxSize(width: number, height: number): Promise<void>;
/**
 * Moves the window this webview is running in to the specified position.
 * @param x The x coordinate to move the window to.
 * @param y The y coordinate to move the window to.
 */
declare function moveWindowTo(x: number, y: number): Promise<void>;
/**
 * Moves the window this webview is running in by the specified amount.
 * @param x The amount to move the window in the x direction.
 * @param y The amount to move the window in the y direction.
 */
declare function moveWindowBy(x: number, y: number): Promise<void>;
/**
 * Gets the size of the window this webview is running in.
 * @returns Dimensions of the window.
 */
declare function getWindowSize(): Promise<{
    width: number;
    height: number;
}>;
/**
 * Gets the position of the window this webview is running in.
 * @returns Position of the window from the top left corner of the screen.
 */
declare function getWindowPosition(): Promise<{
    x: number;
    y: number;
}>;
/**
 * Checks if the window this webview is running in is resizable.
 * @returns Whether the window is resizable or not.
 */
declare function isWindowResizable(): Promise<boolean>;
/**
 * Checks if the window this webview is running in is always on top.
 * @returns Whether the window is always on top or not.
 */
declare function isWindowAlwaysOnTop(): Promise<boolean>;
/**
 * Checks if the window this webview is running in is maximized.
 * @returns Whether the window is maximized or not.
 */
declare function isWindowMaximized(): Promise<boolean>;
/**
 * Checks if the window this webview is running in is minimized.
 * @returns Whether the window is minimized or not.
 */
declare function isWindowMinimized(): Promise<boolean>;
/**
 * Checks if the window this webview is running in is restored (not maximized nor minimized).
 * @returns Whether the window is restored or not.
 */
declare function isWindowRestored(): Promise<boolean>;
/**
 * Checks if the window this webview is running in is hidden.
 * @returns Whether the window is hidden or not.
 */
declare function isWindowHidden(): Promise<boolean>;
/**
 * Brings the window this webview is running in to the front and focuses it.
 */
declare function focusWindow(): Promise<void>;
/**
 * Centers the window this webview is running in on its screen.
 */
declare function centerWindow(): Promise<void>;
/**
 * Enters or exits fullscreen in the window this webview is running in.
 * @param fullscreen Whether the window should be in fullscreen.
 */
declare function setWindowFullscreen(fullscreen: boolean): Promise<void>;
/**
 * Checks if the window this webview is running in is in fullscreen.
 * @returns Whether the window is in fullscreen.
 */
declare function isWindowFullscreen(): Promise<boolean>;

declare const SET_TITLE_BINDING_NAME = "webview:setTitle";
declare const MAXIMIZE_BINDING_NAME = "webview:maximize";
declare const MINIMIZE_BINDING_NAME = "webview:minimize";
declare const RESTORE_BINDING_NAME = "webview:restore";
declare const CLOSE_BINDING_NAME = "webview:close";
declare const SHOW_BINDING_NAME = "webview:show";
declare const HIDE_BINDING_NAME = "webview:hide";
declare const SET_RESIZABLE_BINDING_NAME = "webview:setResizable";
declare const SET_ALWAYS_ON_TOP_BINDING_NAME = "webview:setAlwaysOnTop";
declare const SET_SIZE_BINDING_NAME = "webview:setSize";
declare const SET_MIN_SIZE_BINDING_NAME = "webview:setMinSize";
declare const SET_MAX_SIZE_BINDING_NAME = "webview:setMaxSize";
declare const MOVE_TO_BINDING_NAME = "webview:setPosition";
declare const MOVE_BY_BINDING_NAME = "webview:move";
declare const GET_SIZE_BINDING_NAME = "webview:getSize";
declare const GET_POSITION_BINDING_NAME = "webview:getPosition";
declare const IS_RESIZABLE_BINDING_NAME = "webview:isResizable";
declare const IS_ALWAYS_ON_TOP_BINDING_NAME = "webview:isAlwaysOnTop";
declare const IS_MAXIMIZED_BINDING_NAME = "webview:isMaximized";
declare const IS_MINIMIZED_BINDING_NAME = "webview:isMinimized";
declare const IS_RESTORED_BINDING_NAME = "webview:isRestored";
declare const IS_HIDDEN_BINDING_NAME = "webview:isHidden";
declare const FOCUS_BINDING_NAME = "webview:focus";
declare const CENTER_BINDING_NAME = "webview:center";
declare const SET_FULLSCREEN_BINDING_NAME = "webview:setFullscreen";
declare const IS_FULLSCREEN_BINDING_NAME = "webview:isFullscreen";
declare global {
    interface Window {
        /**
         * Reserved namespace for bindings injected by webview-cpp.
         */
        webview: {
            [SET_TITLE_BINDING_NAME]: (title: string) => Promise<void>;
            [MAXIMIZE_BINDING_NAME]: () => Promise<void>;
            [MINIMIZE_BINDING_NAME]: () => Promise<void>;
            [RESTORE_BINDING_NAME]: () => Promise<void>;
            [CLOSE_BINDING_NAME]: () => Promise<void>;
            [SHOW_BINDING_NAME]: () => Promise<void>;
            [HIDE_BINDING_NAME]: () => Promise<void>;
            [SET_RESIZABLE_BINDING_NAME]: (resizable: boolean) => Promise<void>;
            [SET_ALWAYS_ON_TOP_BINDING_NAME]: (alwaysOnTop: boolean) => Promise<void>;
            [SET_MIN_SIZE_BINDING_NAME]: (width: number, height: number) => Promise<void>;
            [SET_MAX_SIZE_BINDING_NAME]: (width: number, height: number) => Promise<void>;
            [SET_SIZE_BINDING_NAME]: (width: number, height: number) => Promise<void>;
            [MOVE_TO_BINDING_NAME]: (x: number, y: number) => Promise<void>;
            [MOVE_BY_BINDING_NAME]: (deltaX: number, deltaY: number) => Promise<void>;
            [GET_SIZE_BINDING_NAME]: () => Promise<{
                width: number;
                height: number;
            }>;
            [GET_POSITION_BINDING_NAME]: () => Promise<{
                x: number;
                y: number;
            }>;
            [IS_RESIZABLE_BINDING_NAME]: () => Promise<boolean>;
            [IS_ALWAYS_ON_TOP_BINDING_NAME]: () => Promise<boolean>;
            [IS_MAXIMIZED_BINDING_NAME]: () => Promise<boolean>;
            [IS_MINIMIZED_BINDING_NAME]: () => Promise<boolean>;
            [IS_RESTORED_BINDING_NAME]: () => Promise<boolean>;
            [IS_HIDDEN_BINDING_NAME]: () => Promise<boolean>;
            [FOCUS_BINDING_NAME]: () => Promise<void>;
            [CENTER_BINDING_NAME]: () => Promise<void>;
            [SET_FULLSCREEN_BINDING_NAME]: (fullscreen: boolean) => Promise<void>;
            [IS_FULLSCREEN_BINDING_NAME]: () => Promise<boolean>;
        };
    }
}
/**
 * Type of a binding result returned as event.
 * Can be successful or an error, and contains the ack number of the binding call.
 */
type BindingResult<T> = {
    ack: number;
} & ({
    status: "success";
    result: T;
} | {
    status: "error";
    error: string;
});

export { type BindingResult, centerWindow, closeWindow, focusWindow, getWindowPosition, getWindowSize, hideWindow, invoke, isWindowAlwaysOnTop, isWindowFullscreen, isWindowHidden, isWindowMaximized, isWindowMinimized, isWindowResizable, isWindowRestored, listen, maximizeWindow, minimizeWindow, moveWindowBy, moveWindowTo, restoreWindow, setWindowAlwaysOnTop, setWindowFullscreen, setWindowMaxSize, setWindowMinSize, setWindowResizable, setWindowSize, setWindowTitle, showWindow };
