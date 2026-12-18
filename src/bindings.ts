import { listen } from "./events";
import { BindingResult } from "./types";

interface IPendingCall {
    resolve: (value: unknown) => void;
    reject: (reason: Error) => void;
}

const pending = new Map<number, IPendingCall>();
let seq = 0;

listen<BindingResult<unknown>>("bindingResult", (detail: BindingResult<unknown>) => {
    const call = pending.get(detail.ack);
    if (!call) return;
    pending.delete(detail.ack);

    if (detail.status === "error") call.reject(new Error(detail.error));
    else call.resolve(detail.result);
});

export function internalInvoke<T = unknown>(bindingName: string, ...args: unknown[]): Promise<T> {
    const fn = window.webview?.[`${bindingName}` as keyof Window["webview"]] as ((...args: unknown[]) => void) | undefined;
    if (!fn || typeof fn !== "function") {
        return Promise.reject(new Error(`Binding not found: ${bindingName}`));
    }

    const currentSeq = seq++;

    return new Promise<T>((resolve, reject) => {
        pending.set(currentSeq, { resolve: resolve as (value: unknown) => void, reject });
        fn(...args, currentSeq);
    });
}

/**
 * Asynchronously invokes a native binding function and returns its result.
 *
 * @param bindingName Name of the native binding function to invoke.
 * @param args Arguments to pass to the native binding function.
 * @returns A promise that resolves to the result of the native binding function, or rejects with
 * the error thrown by it (or if the binding does not exist).
 */
export async function invoke<T = unknown>(bindingName: string, ...args: unknown[]): Promise<T> {
    return internalInvoke<T>(`binding:${bindingName}`, ...args);
}
