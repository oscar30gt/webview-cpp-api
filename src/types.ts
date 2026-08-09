export const CUSTOM_EVENT_NAME = "webview:customEvent";
export const START_WINDOW_DRAG_NAME = "webview:startWindowDrag";

// Names of builtin bindings that can be used for window state management and querying.
export const SET_TITLE_BINDING_NAME = "webview:setTitle";
export const MAXIMIZE_BINDING_NAME = "webview:maximize";
export const MINIMIZE_BINDING_NAME = "webview:minimize";
export const RESTORE_BINDING_NAME = "webview:restore";
export const CLOSE_BINDING_NAME = "webview:close";
export const SHOW_BINDING_NAME = "webview:show";
export const HIDE_BINDING_NAME = "webview:hide";
export const SET_RESIZABLE_BINDING_NAME = "webview:setResizable";
export const SET_ALWAYS_ON_TOP_BINDING_NAME = "webview:setAlwaysOnTop";
export const SET_SIZE_BINDING_NAME = "webview:setSize";
export const SET_MIN_SIZE_BINDING_NAME = "webview:setMinSize";
export const SET_MAX_SIZE_BINDING_NAME = "webview:setMaxSize";
export const MOVE_TO_BINDING_NAME = "webview:moveTo";
export const MOVE_BY_BINDING_NAME = "webview:moveBy";
export const GET_SIZE_BINDING_NAME = "webview:getSize";
export const GET_POSITION_BINDING_NAME = "webview:getPosition";
export const IS_RESIZABLE_BINDING_NAME = "webview:isResizable";
export const IS_ALWAYS_ON_TOP_BINDING_NAME = "webview:isAlwaysOnTop";
export const IS_MAXIMIZED_BINDING_NAME = "webview:isMaximized";
export const IS_MINIMIZED_BINDING_NAME = "webview:isMinimized";
export const IS_RESTORED_BINDING_NAME = "webview:isRestored";
export const IS_HIDDEN_BINDING_NAME = "webview:isHidden";

// Declarations for functions injected into the window object by `webview::webview::bind()`;
declare global {
    interface Window {
        [CUSTOM_EVENT_NAME]: (channel: string, ...args: unknown[]) => Promise<{ status: boolean; message?: unknown; }>;
        [START_WINDOW_DRAG_NAME]: () => void;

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

        [GET_SIZE_BINDING_NAME]: () => Promise<{ width: number; height: number; }>;
        [GET_POSITION_BINDING_NAME]: () => Promise<{ x: number; y: number; }>;
        [IS_RESIZABLE_BINDING_NAME]: () => Promise<boolean>;
        [IS_ALWAYS_ON_TOP_BINDING_NAME]: () => Promise<boolean>;
        [IS_MAXIMIZED_BINDING_NAME]: () => Promise<boolean>;
        [IS_MINIMIZED_BINDING_NAME]: () => Promise<boolean>;
        [IS_RESTORED_BINDING_NAME]: () => Promise<boolean>;
        [IS_HIDDEN_BINDING_NAME]: () => Promise<boolean>;
    }
}

/**
 * Value returned by a binding invocation.
 * @template T The type of the value that is expected to be returned by the invocation.
 */
export type InvokeFnResponse<T> = {

    /**
     * Status of the invocation. If true, the invocation was successful and a value is returned. If false, an error occurred and the error message is returned.
     */
    status: true;

    /**
     * Value returned by the invocation. This is only present if the status is true.
     */
    value: T;
} | {

    /**
     * Status of the invocation. If true, the invocation was successful and a value is returned. If false, an error occurred and the error message is returned.
     */
    status: false;
    
    /**
     * Error message returned by the invocation. This is only present if the status is false.
     */
    error: string;
};