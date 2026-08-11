// -------- Initialization ------------------------------------------------------------------------


// Listener registry
const listeners: Map<string, ((detail: unknown) => void)[]> = new Map();

// Main listener for events coming from the native side.
// This listener will dispatch the events to the appropriate registered callbacks.
window.addEventListener('webview', (event: Event) => {

    const evDetail = (event as CustomEvent).detail as { eventName: string; detail: unknown; };
    const { eventName, detail } = evDetail;

    listeners.get(eventName)?.forEach((callback) =>
        callback(detail)
    );
});


// -------- Interface -----------------------------------------------------------------------------


/**
 * Registers a listener for a specific event.
 * 
 * @param eventName Name of the event to listen for.
 * @param callback Function to call when the event is received.
 * @returns A function to unsubscribe the listener.
 */
export function listen<T>(eventName: string, callback: (detail: T) => void): () => void {
    if (!listeners.has(eventName)) listeners.set(eventName, []);
    listeners.get(eventName)?.push(callback as (detail: unknown) => void);

    // Unsubscribe function to remove the listener
    return () => listeners.set(eventName, listeners.get(eventName)?.filter((cb) => cb !== callback) || []);
}