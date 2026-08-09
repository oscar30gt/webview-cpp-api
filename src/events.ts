import { CUSTOM_EVENT_NAME } from "./types";


// -------- Initialization ------------------------------------------------------------------------


// Listener registry
const listeners: Map<string, ((...args: unknown[]) => void)[]> = new Map();

// Main listener for events coming from the native side.
// This listener will dispatch the events to the appropriate registered callbacks.
window.addEventListener('drift-event', (event: Event) => {
    const detail = (event as CustomEvent).detail as { eventName: string; args: unknown[]; };
    listeners.get(detail.eventName)?.forEach((callback) => callback(...detail.args));
});


// -------- Interface -----------------------------------------------------------------------------


/**
 * Dispatches an event that can be listened to in both the web and native contexts.
 * 
 * @param eventName Name of the event to dispatch.
 * @param args Arguments to pass to the event listeners.
 */
export function dispatch(eventName: string, ...args: unknown[]): void {
    window[CUSTOM_EVENT_NAME](eventName, ...args);
}

/**
 * Registers a listener for a specific event.
 * 
 * @param eventName Name of the event to listen for.
 * @param callback Function to call when the event is received.
 * @returns A function to unsubscribe the listener.
 */
export function listen(eventName: "engine:customEvent" | string, callback: (...args: unknown[]) => void): () => void {
    if (!listeners.has(eventName)) listeners.set(eventName, []);
    listeners.get(eventName)?.push(callback);

    // Unsubscribe function to remove the listener
    return () => listeners.set(eventName, listeners.get(eventName)?.filter((cb) => cb !== callback) || []);
}