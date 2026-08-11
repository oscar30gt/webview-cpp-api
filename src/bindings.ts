import { listen } from "./events";
import { BindingResult } from "./types";

const resolvers = new Map<number, (value: unknown) => void>();
let seq = 0;

listen<BindingResult<unknown>>("bindingResult", (detail: BindingResult<unknown>) => {

    const { ack, status } = detail;
    if (status === "error") {
        throw new Error(detail.error);
    }

    const resolver = resolvers.get(ack);
    if (!resolver) return;

    const { result } = detail;
    resolver(result);
    resolvers.delete(ack);
});

export function internalInvoke<T = unknown>(bindingName: string, ...args: unknown[]): Promise<T> {
    const fn = window.webview[`${bindingName}` as keyof Window["webview"]] as ((...args: unknown[]) => void) | undefined;
    if (!fn || typeof fn !== "function") {
        throw new Error(`Binding not found: ${bindingName}`);
    }

    const currentSeq = seq++;

    return new Promise<T>((resolve) => {
        resolvers.set(currentSeq, resolve as (value: unknown) => void);
        fn(...args, currentSeq);
    });
}

/**
 * Asynchronously invokes a native binding function and returns its result.
 * 
 * @param bindingName Name of the native binding function to invoke.
 * @param args Arguments to pass to the native binding function.
 * @returns A promise that resolves to the result of the native binding function.
 */
export async function invoke<T = unknown>(bindingName: string, ...args: unknown[]): Promise<T> {
    return internalInvoke<T>(`binding:${bindingName}`, ...args);
}