/**
 * Shared UI utility helpers.
 *
 * `cn()` merges arbitrary Tailwind class inputs (strings, arrays, objects,
 * falsey values) into a single className string, resolving conflicting
 * utilities via `tailwind-merge` so `cn("p-2", condition && "p-4")` keeps
 * only the last one.
 */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
