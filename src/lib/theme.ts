export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "sentrune-theme";

export const THEME_META_COLORS: Record<Theme, string> = {
  dark: "#0a0e0d",
  light: "#f4f6f2",
};

export function isTheme(value: unknown): value is Theme {
  return value === "dark" || value === "light";
}

/* Executed synchronously before first paint to prevent light/dark flashes.
   Reads persisted user preference first, then falls back to OS preference,
   then defaults to dark when system preference is unavailable. */
export const THEME_INIT_SCRIPT = `(function(){try{var k='${THEME_STORAGE_KEY}';var s=localStorage.getItem(k);var t=(s==='light'||s==='dark')?s:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');var r=document.documentElement;r.dataset.theme=t;r.style.colorScheme=t;var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',t==='light'?'${THEME_META_COLORS.light}':'${THEME_META_COLORS.dark}');}}catch(e){document.documentElement.dataset.theme='dark';document.documentElement.style.colorScheme='dark';}})();`;
