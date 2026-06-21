import { ConvexReactClient } from "convex/react";

// ConvexReactClient expects the backend URL. Use an empty string in dev/demo mode.
export const convex = new ConvexReactClient((import.meta as unknown as { env?: { VITE_CONVEX_URL?: string } }).env?.VITE_CONVEX_URL ?? "");
