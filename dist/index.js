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
  centerWindow: () => centerWindow,
  closeWindow: () => closeWindow,
  focusWindow: () => focusWindow,
  getWindowPosition: () => getWindowPosition,
  getWindowSize: () => getWindowSize,
  hideWindow: () => hideWindow,
  invoke: () => invoke,
  isWindowAlwaysOnTop: () => isWindowAlwaysOnTop,
  isWindowFullscreen: () => isWindowFullscreen,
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
  setWindowFullscreen: () => setWindowFullscreen,
  setWindowMaxSize: () => setWindowMaxSize,
  setWindowMinSize: () => setWindowMinSize,
  setWindowResizable: () => setWindowResizable,
  setWindowSize: () => setWindowSize,
  setWindowTitle: () => setWindowTitle,
  showWindow: () => showWindow
});
module.exports = __toCommonJS(index_exports);

// src/events.ts
var listeners = /* @__PURE__ */ new Map();
window.addEventListener("webview", (event) => {
  const evDetail = event.detail;
  const { eventName, detail } = evDetail;
  listeners.get(eventName)?.forEach(
    (callback) => callback(detail)
  );
});
function listen(eventName, callback) {
  if (!listeners.has(eventName)) listeners.set(eventName, []);
  listeners.get(eventName)?.push(callback);
  return () => listeners.set(eventName, listeners.get(eventName)?.filter((cb) => cb !== callback) || []);
}

// src/bindings.ts
var pending = /* @__PURE__ */ new Map();
var seq = 0;
listen("bindingResult", (detail) => {
  const call = pending.get(detail.ack);
  if (!call) return;
  pending.delete(detail.ack);
  if (detail.status === "error") call.reject(new Error(detail.error));
  else call.resolve(detail.result);
});
function internalInvoke(bindingName, ...args) {
  const fn = window.webview?.[`${bindingName}`];
  if (!fn || typeof fn !== "function") {
    return Promise.reject(new Error(`Binding not found: ${bindingName}`));
  }
  const currentSeq = seq++;
  return new Promise((resolve, reject) => {
    pending.set(currentSeq, { resolve, reject });
    fn(...args, currentSeq);
  });
}
async function invoke(bindingName, ...args) {
  return internalInvoke(`binding:${bindingName}`, ...args);
}

// src/types.ts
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
var MOVE_TO_BINDING_NAME = "webview:setPosition";
var MOVE_BY_BINDING_NAME = "webview:move";
var GET_SIZE_BINDING_NAME = "webview:getSize";
var GET_POSITION_BINDING_NAME = "webview:getPosition";
var IS_RESIZABLE_BINDING_NAME = "webview:isResizable";
var IS_ALWAYS_ON_TOP_BINDING_NAME = "webview:isAlwaysOnTop";
var IS_MAXIMIZED_BINDING_NAME = "webview:isMaximized";
var IS_MINIMIZED_BINDING_NAME = "webview:isMinimized";
var IS_RESTORED_BINDING_NAME = "webview:isRestored";
var IS_HIDDEN_BINDING_NAME = "webview:isHidden";
var FOCUS_BINDING_NAME = "webview:focus";
var CENTER_BINDING_NAME = "webview:center";
var SET_FULLSCREEN_BINDING_NAME = "webview:setFullscreen";
var IS_FULLSCREEN_BINDING_NAME = "webview:isFullscreen";

// src/builtins.ts
async function setWindowTitle(title) {
  await internalInvoke(SET_TITLE_BINDING_NAME, title);
}
async function minimizeWindow() {
  await internalInvoke(MINIMIZE_BINDING_NAME);
}
async function maximizeWindow() {
  await internalInvoke(MAXIMIZE_BINDING_NAME);
}
async function restoreWindow() {
  await internalInvoke(RESTORE_BINDING_NAME);
}
async function closeWindow() {
  await internalInvoke(CLOSE_BINDING_NAME);
}
async function showWindow() {
  await internalInvoke(SHOW_BINDING_NAME);
}
async function hideWindow() {
  await internalInvoke(HIDE_BINDING_NAME);
}
async function setWindowResizable(resizable) {
  await internalInvoke(SET_RESIZABLE_BINDING_NAME, resizable);
}
async function setWindowAlwaysOnTop(alwaysOnTop) {
  await internalInvoke(SET_ALWAYS_ON_TOP_BINDING_NAME, alwaysOnTop);
}
async function setWindowSize(width, height) {
  await internalInvoke(SET_SIZE_BINDING_NAME, width, height);
}
async function setWindowMinSize(width, height) {
  await internalInvoke(SET_MIN_SIZE_BINDING_NAME, width, height);
}
async function setWindowMaxSize(width, height) {
  await internalInvoke(SET_MAX_SIZE_BINDING_NAME, width, height);
}
async function moveWindowTo(x, y) {
  await internalInvoke(MOVE_TO_BINDING_NAME, x, y);
}
async function moveWindowBy(x, y) {
  await internalInvoke(MOVE_BY_BINDING_NAME, x, y);
}
async function getWindowSize() {
  return await internalInvoke(GET_SIZE_BINDING_NAME);
}
async function getWindowPosition() {
  return await internalInvoke(GET_POSITION_BINDING_NAME);
}
async function isWindowResizable() {
  return await internalInvoke(IS_RESIZABLE_BINDING_NAME);
}
async function isWindowAlwaysOnTop() {
  return await internalInvoke(IS_ALWAYS_ON_TOP_BINDING_NAME);
}
async function isWindowMaximized() {
  return await internalInvoke(IS_MAXIMIZED_BINDING_NAME);
}
async function isWindowMinimized() {
  return await internalInvoke(IS_MINIMIZED_BINDING_NAME);
}
async function isWindowRestored() {
  return await internalInvoke(IS_RESTORED_BINDING_NAME);
}
async function isWindowHidden() {
  return await internalInvoke(IS_HIDDEN_BINDING_NAME);
}
async function focusWindow() {
  await internalInvoke(FOCUS_BINDING_NAME);
}
async function centerWindow() {
  await internalInvoke(CENTER_BINDING_NAME);
}
async function setWindowFullscreen(fullscreen) {
  await internalInvoke(SET_FULLSCREEN_BINDING_NAME, fullscreen);
}
async function isWindowFullscreen() {
  return await internalInvoke(IS_FULLSCREEN_BINDING_NAME);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  centerWindow,
  closeWindow,
  focusWindow,
  getWindowPosition,
  getWindowSize,
  hideWindow,
  invoke,
  isWindowAlwaysOnTop,
  isWindowFullscreen,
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
  setWindowFullscreen,
  setWindowMaxSize,
  setWindowMinSize,
  setWindowResizable,
  setWindowSize,
  setWindowTitle,
  showWindow
});
