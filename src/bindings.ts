import { InvokeFnResponse } from "./types";

/**
 * Asynchronously invokes a native binding function and returns its result.
 * 
 * @param bindingName Name of the native binding function to invoke.
 * @param args Arguments to pass to the native binding function.
 * @returns A promise that resolves to the result of the native binding function.
 */
export async function invoke<T = unknown>(bindingName: string, ...args: unknown[]): Promise<T> {
    const fn = window[`binding:${bindingName}` as keyof Window];
    if (!fn || typeof fn !== "function") {
        throw new Error(`Binding not found: ${bindingName}`);
    }

    const res = await fn(...args) as InvokeFnResponse<T>;
    if (!res.status) {
        throw new Error(`Error invoking ${bindingName}: ${res.error}`);
    }
    
    return res.value;
}