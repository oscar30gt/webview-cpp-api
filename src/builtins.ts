import {
    SET_TITLE_BINDING_NAME,
    MAXIMIZE_BINDING_NAME,
    MINIMIZE_BINDING_NAME,
    RESTORE_BINDING_NAME,
    CLOSE_BINDING_NAME,
    SHOW_BINDING_NAME,
    HIDE_BINDING_NAME,
    SET_RESIZABLE_BINDING_NAME,
    SET_ALWAYS_ON_TOP_BINDING_NAME,
    SET_SIZE_BINDING_NAME,
    SET_MIN_SIZE_BINDING_NAME,
    SET_MAX_SIZE_BINDING_NAME,
    MOVE_TO_BINDING_NAME,
    MOVE_BY_BINDING_NAME,
    GET_SIZE_BINDING_NAME,
    GET_POSITION_BINDING_NAME,
    IS_RESIZABLE_BINDING_NAME,
    IS_ALWAYS_ON_TOP_BINDING_NAME,
    IS_MAXIMIZED_BINDING_NAME,
    IS_MINIMIZED_BINDING_NAME,
    IS_RESTORED_BINDING_NAME,
    IS_HIDDEN_BINDING_NAME,
    FOCUS_BINDING_NAME,
    CENTER_BINDING_NAME,
    SET_FULLSCREEN_BINDING_NAME,
    IS_FULLSCREEN_BINDING_NAME
} from "./types";

import { internalInvoke } from "./bindings";

/**
 * Sets the title of the window this webview is running in.
 */
export async function setWindowTitle(title: string): Promise<void> {
    await internalInvoke(SET_TITLE_BINDING_NAME, title);
}

/**
 * Minimizes the window this webview is running in.
 */
export async function minimizeWindow(): Promise<void> {
    await internalInvoke(MINIMIZE_BINDING_NAME);
}

/**
 * Maximizes the window this webview is running in.
 */
export async function maximizeWindow(): Promise<void> {
    await internalInvoke(MAXIMIZE_BINDING_NAME);
}

/**
 * Restores (not maximized nor minimized) the window this webview is running in.
 */
export async function restoreWindow(): Promise<void> {
    await internalInvoke(RESTORE_BINDING_NAME);
}

/**
 * Closes the window this webview is running in.
 */
export async function closeWindow(): Promise<void> {
    await internalInvoke(CLOSE_BINDING_NAME);
}

/**
 * Shows the window this webview is running in.
 */
export async function showWindow(): Promise<void> {
    await internalInvoke(SHOW_BINDING_NAME);
}

/**
 * Hides the window this webview is running in.
 */
export async function hideWindow(): Promise<void> {
    await internalInvoke(HIDE_BINDING_NAME);
}

/**
 * Makes the window this webview is running in resizable or not resizable.
 * @param resizable Whether the window should be resizable or not.
 */
export async function setWindowResizable(resizable: boolean): Promise<void> {
    await internalInvoke(SET_RESIZABLE_BINDING_NAME, resizable);
}

/**
 * Sets the window this webview is running in to be always on top or not.
 * @param alwaysOnTop Whether the window should be always on top or not.
 */
export async function setWindowAlwaysOnTop(alwaysOnTop: boolean): Promise<void> {
    await internalInvoke(SET_ALWAYS_ON_TOP_BINDING_NAME, alwaysOnTop);
}

/**
 * Sets the size of the window this webview is running in.
 * @param width The width of the window.
 * @param height The height of the window.
 */
export async function setWindowSize(width: number, height: number): Promise<void> {
    await internalInvoke(SET_SIZE_BINDING_NAME, width, height);
}

/**
 * Sets the minimum size of the window this webview is running in.
 * @param width The minimum width of the window.
 * @param height The minimum height of the window.
 */
export async function setWindowMinSize(width: number, height: number): Promise<void> {
    await internalInvoke(SET_MIN_SIZE_BINDING_NAME, width, height);
}

/**
 * Sets the maximum size of the window this webview is running in.
 * @param width The maximum width of the window.
 * @param height The maximum height of the window.
 */
export async function setWindowMaxSize(width: number, height: number): Promise<void> {
    await internalInvoke(SET_MAX_SIZE_BINDING_NAME, width, height);
}

/**
 * Moves the window this webview is running in to the specified position.
 * @param x The x coordinate to move the window to.
 * @param y The y coordinate to move the window to.
 */
export async function moveWindowTo(x: number, y: number): Promise<void> {
    await internalInvoke(MOVE_TO_BINDING_NAME, x, y);
}

/**
 * Moves the window this webview is running in by the specified amount.
 * @param x The amount to move the window in the x direction.
 * @param y The amount to move the window in the y direction.
 */
export async function moveWindowBy(x: number, y: number): Promise<void> {
    await internalInvoke(MOVE_BY_BINDING_NAME, x, y);
}

/**
 * Gets the size of the window this webview is running in.
 * @returns Dimensions of the window.
 */
export async function getWindowSize(): Promise<{ width: number; height: number }> {
    return await internalInvoke(GET_SIZE_BINDING_NAME);
}

/**
 * Gets the position of the window this webview is running in.
 * @returns Position of the window from the top left corner of the screen.
 */
export async function getWindowPosition(): Promise<{ x: number; y: number }> {
    return await internalInvoke(GET_POSITION_BINDING_NAME);
}

/**
 * Checks if the window this webview is running in is resizable.
 * @returns Whether the window is resizable or not.
 */
export async function isWindowResizable(): Promise<boolean> {
    return await internalInvoke(IS_RESIZABLE_BINDING_NAME);
}

/**
 * Checks if the window this webview is running in is always on top.
 * @returns Whether the window is always on top or not.
 */
export async function isWindowAlwaysOnTop(): Promise<boolean> {
    return await internalInvoke(IS_ALWAYS_ON_TOP_BINDING_NAME);
}

/**
 * Checks if the window this webview is running in is maximized.
 * @returns Whether the window is maximized or not.
 */
export async function isWindowMaximized(): Promise<boolean> {
    return await internalInvoke(IS_MAXIMIZED_BINDING_NAME);
}

/**
 * Checks if the window this webview is running in is minimized.
 * @returns Whether the window is minimized or not.
 */
export async function isWindowMinimized(): Promise<boolean> {
    return await internalInvoke(IS_MINIMIZED_BINDING_NAME);
}

/**
 * Checks if the window this webview is running in is restored (not maximized nor minimized).
 * @returns Whether the window is restored or not.
 */
export async function isWindowRestored(): Promise<boolean> {
    return await internalInvoke(IS_RESTORED_BINDING_NAME);
}

/**
 * Checks if the window this webview is running in is hidden.
 * @returns Whether the window is hidden or not.
 */
export async function isWindowHidden(): Promise<boolean> {
    return await internalInvoke(IS_HIDDEN_BINDING_NAME);
}
/**
 * Brings the window this webview is running in to the front and focuses it.
 */
export async function focusWindow(): Promise<void> {
    await internalInvoke(FOCUS_BINDING_NAME);
}

/**
 * Centers the window this webview is running in on its screen.
 */
export async function centerWindow(): Promise<void> {
    await internalInvoke(CENTER_BINDING_NAME);
}

/**
 * Enters or exits fullscreen in the window this webview is running in.
 * @param fullscreen Whether the window should be in fullscreen.
 */
export async function setWindowFullscreen(fullscreen: boolean): Promise<void> {
    await internalInvoke(SET_FULLSCREEN_BINDING_NAME, fullscreen);
}

/**
 * Checks if the window this webview is running in is in fullscreen.
 * @returns Whether the window is in fullscreen.
 */
export async function isWindowFullscreen(): Promise<boolean> {
    return await internalInvoke(IS_FULLSCREEN_BINDING_NAME);
}
