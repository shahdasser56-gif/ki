export const staticDemo = process.env.NEXT_PUBLIC_STATIC_DEMO === "true";

export function assetUrl(path: string) {
  return (process.env.NEXT_PUBLIC_BASE_PATH || "") + path;
}
