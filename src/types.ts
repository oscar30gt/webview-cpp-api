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
export const MOVE_TO_BINDING_NAME = "webview:setPosition";
export const MOVE_BY_BINDING_NAME = "webview:move";
export const GET_SIZE_BINDING_NAME = "webview:getSize";
export const GET_POSITION_BINDING_NAME = "webview:getPosition";
export const IS_RESIZABLE_BINDING_NAME = "webview:isResizable";
export const IS_ALWAYS_ON_TOP_BINDING_NAME = "webview:isAlwaysOnTop";
export const IS_MAXIMIZED_BINDING_NAME = "webview:isMaximized";
export const IS_MINIMIZED_BINDING_NAME = "webview:isMinimized";
export const IS_RESTORED_BINDING_NAME = "webview:isRestored";
export const IS_HIDDEN_BINDING_NAME = "webview:isHidden";
export const FOCUS_BINDING_NAME = "webview:focus";
export const CENTER_BINDING_NAME = "webview:center";
export const SET_FULLSCREEN_BINDING_NAME = "webview:setFullscreen";
export const IS_FULLSCREEN_BINDING_NAME = "webview:isFullscreen";

// Declarations for functions injected into the window object by `webview::webview::bind()`;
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

            [GET_SIZE_BINDING_NAME]: () => Promise<{ width: number; height: number; }>;
            [GET_POSITION_BINDING_NAME]: () => Promise<{ x: number; y: number; }>;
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
export type BindingResult<T> = {
    ack: number;
} & ({
    status: "success";
    result: T;
} | {
    status: "error";
    error: string;
})