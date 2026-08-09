"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  closeWindow: () => closeWindow,
  dispatch: () => dispatch,
  getWindowPosition: () => getWindowPosition,
  getWindowSize: () => getWindowSize,
  hideWindow: () => hideWindow,
  invoke: () => invoke,
  isWindowAlwaysOnTop: () => isWindowAlwaysOnTop,
  isWindowHidden: () => isWindowHidden,
  isWindowMaximized: () => isWindowMaximized,
  isWindowMinimized: () => isWindowMinimized,
  isWindowResizable: () => isWindowResizable,
  isWindowRestored: () => isWindowRestored,
  listen: () => listen,
  maximizeWindow: () => maximizeWindow,
  minimizeWindow: () => minimizeWindow,
  moveWindowBy: () => moveWindowBy,
  moveWindowTo: () => moveWindowTo,
  restoreWindow: () => restoreWindow,
  setWindowAlwaysOnTop: () => setWindowAlwaysOnTop,
  setWindowMaxSize: () => setWindowMaxSize,
  setWindowMinSize: () => setWindowMinSize,
  setWindowResizable: () => setWindowResizable,
  setWindowSize: () => setWindowSize,
  setWindowTitle: () => setWindowTitle,
  showWindow: () => showWindow
});
module.exports = __toCommonJS(index_exports);

// src/types.ts
var CUSTOM_EVENT_NAME = "webview:customEvent";
var SET_TITLE_BINDING_NAME = "webview:setTitle";
var MAXIMIZE_BINDING_NAME = "webview:maximize";
var MINIMIZE_BINDING_NAME = "webview:minimize";
var RESTORE_BINDING_NAME = "webview:restore";
var CLOSE_BINDING_NAME = "webview:close";
var SHOW_BINDING_NAME = "webview:show";
var HIDE_BINDING_NAME = "webview:hide";
var SET_RESIZABLE_BINDING_NAME = "webview:setResizable";
var SET_ALWAYS_ON_TOP_BINDING_NAME = "webview:setAlwaysOnTop";
var SET_SIZE_BINDING_NAME = "webview:setSize";
var SET_MIN_SIZE_BINDING_NAME = "webview:setMinSize";
var SET_MAX_SIZE_BINDING_NAME = "webview:setMaxSize";
var MOVE_TO_BINDING_NAME = "webview:moveTo";
var MOVE_BY_BINDING_NAME = "webview:moveBy";
var GET_SIZE_BINDING_NAME = "webview:getSize";
var GET_POSITION_BINDING_NAME = "webview:getPosition";
var IS_RESIZABLE_BINDING_NAME = "webview:isResizable";
var IS_ALWAYS_ON_TOP_BINDING_NAME = "webview:isAlwaysOnTop";
var IS_MAXIMIZED_BINDING_NAME = "webview:isMaximized";
var IS_MINIMIZED_BINDING_NAME = "webview:isMinimized";
var IS_RESTORED_BINDING_NAME = "webview:isRestored";
var IS_HIDDEN_BINDING_NAME = "webview:isHidden";

// src/events.ts
var listeners = /* @__PURE__ */ new Map();
window.addEventListener("drift-event", (event) => {
  const detail = event.detail;
  listeners.get(detail.eventName)?.forEach((callback) => callback(...detail.args));
});
function dispatch(eventName, ...args) {
  window[CUSTOM_EVENT_NAME](eventName, ...args);
}
function listen(eventName, callback) {
  if (!listeners.has(eventName)) listeners.set(eventName, []);
  listeners.get(eventName)?.push(callback);
  return () => listeners.set(eventName, listeners.get(eventName)?.filter((cb) => cb !== callback) || []);
}

// src/bindings.ts
async function invoke(bindingName, ...args) {
  const fn = window[`binding:${bindingName}`];
  if (!fn || typeof fn !== "function") {
    throw new Error(`Binding not found: ${bindingName}`);
  }
  const res = await fn(...args);
  if (!res.status) {
    throw new Error(`Error invoking ${bindingName}: ${res.error}`);
  }
  return res.value;
}

// src/builtins.ts
async function setWindowTitle(title) {
  await window[SET_TITLE_BINDING_NAME](title);
}
async function minimizeWindow() {
  await window[MINIMIZE_BINDING_NAME]();
}
async function maximizeWindow() {
  await window[MAXIMIZE_BINDING_NAME]();
}
async function restoreWindow() {
  await window[RESTORE_BINDING_NAME]();
}
async function closeWindow() {
  await window[CLOSE_BINDING_NAME]();
}
async function showWindow() {
  await window[SHOW_BINDING_NAME]();
}
async function hideWindow() {
  await window[HIDE_BINDING_NAME]();
}
async function setWindowResizable(resizable) {
  await window[SET_RESIZABLE_BINDING_NAME](resizable);
}
async function setWindowAlwaysOnTop(alwaysOnTop) {
  await window[SET_ALWAYS_ON_TOP_BINDING_NAME](alwaysOnTop);
}
async function setWindowSize(width, height) {
  await window[SET_SIZE_BINDING_NAME](width, height);
}
async function setWindowMinSize(width, height) {
  await window[SET_MIN_SIZE_BINDING_NAME](width, height);
}
async function setWindowMaxSize(width, height) {
  await window[SET_MAX_SIZE_BINDING_NAME](width, height);
}
async function moveWindowTo(x, y) {
  await window[MOVE_TO_BINDING_NAME](x, y);
}
async function moveWindowBy(x, y) {
  await window[MOVE_BY_BINDING_NAME](x, y);
}
async function getWindowSize() {
  return await window[GET_SIZE_BINDING_NAME]();
}
async function getWindowPosition() {
  return await window[GET_POSITION_BINDING_NAME]();
}
async function isWindowResizable() {
  return await window[IS_RESIZABLE_BINDING_NAME]();
}
async function isWindowAlwaysOnTop() {
  return await window[IS_ALWAYS_ON_TOP_BINDING_NAME]();
}
async function isWindowMaximized() {
  return await window[IS_MAXIMIZED_BINDING_NAME]();
}
async function isWindowMinimized() {
  return await window[IS_MINIMIZED_BINDING_NAME]();
}
async function isWindowRestored() {
  return await window[IS_RESTORED_BINDING_NAME]();
}
async function isWindowHidden() {
  return await window[IS_HIDDEN_BINDING_NAME]();
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  closeWindow,
  dispatch,
  getWindowPosition,
  getWindowSize,
  hideWindow,
  invoke,
  isWindowAlwaysOnTop,
  isWindowHidden,
  isWindowMaximized,
  isWindowMinimized,
  isWindowResizable,
  isWindowRestored,
  listen,
  maximizeWindow,
  minimizeWindow,
  moveWindowBy,
  moveWindowTo,
  restoreWindow,
  setWindowAlwaysOnTop,
  setWindowMaxSize,
  setWindowMinSize,
  setWindowResizable,
  setWindowSize,
  setWindowTitle,
  showWindow
});
