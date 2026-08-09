/**
 * Dispatches an event that can be listened to in both the web and native contexts.
 *
 * @param eventName Name of the event to dispatch.
 * @param args Arguments to pass to the event listeners.
 */
declare function dispatch(eventName: string, ...args: unknown[]): void;
/**
 * Registers a listener for a specific event.
 *
 * @param eventName Name of the event to listen for.
 * @param callback Function to call when the event is received.
 * @returns A function to unsubscribe the listener.
 */
declare function listen(eventName: "engine:customEvent" | string, callback: (...args: unknown[]) => void): () => void;

/**
 * Asynchronously invokes a native binding function and returns its result.
 *
 * @param bindingName Name of the native binding function to invoke.
 * @param args Arguments to pass to the native binding function.
 * @returns A promise that resolves to the result of the native binding function.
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

export { closeWindow, dispatch, getWindowPosition, getWindowSize, hideWindow, invoke, isWindowAlwaysOnTop, isWindowHidden, isWindowMaximized, isWindowMinimized, isWindowResizable, isWindowRestored, listen, maximizeWindow, minimizeWindow, moveWindowBy, moveWindowTo, restoreWindow, setWindowAlwaysOnTop, setWindowMaxSize, setWindowMinSize, setWindowResizable, setWindowSize, setWindowTitle, showWindow };
