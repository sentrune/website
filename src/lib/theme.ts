export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "sentrune-theme";

export const THEME_META_COLORS: Record<Theme, string> = {
  dark: "#0a0e0d",
  light: "#f5f7f4",
};

export function isTheme(value: unknown): value is Theme {
  return value === "dark" || value === "light";
}

export function syncThemeColorMeta(theme: Theme) {
  if (typeof document === "undefined") return;
  const color = THEME_META_COLORS[theme];
  const metas = document.querySelectorAll('meta[name="theme-color"]');
  if (metas.length > 0) {
    metas.forEach((meta) => {
      if (meta.getAttribute("content") !== color) {
        meta.setAttribute("content", color);
      }
    });
    return;
  }
  const meta = document.createElement("meta");
  meta.name = "theme-color";
  meta.content = color;
  document.head.appendChild(meta);
}

/* Executed synchronously before first paint to prevent light/dark flashes.
   Reads persisted user preference first, then falls back to OS preference,
   and updates all <meta name="theme-color"> tags so media-scoped defaults
   never conflict when stored preference differs from system color-scheme. */
export const THEME_INIT_SCRIPT = `(function(){try{var k='${THEME_STORAGE_KEY}';var s=localStorage.getItem(k);var t=(s==='light'||s==='dark')?s:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');var r=document.documentElement;r.dataset.theme=t;r.style.colorScheme=t;var c=t==='light'?'${THEME_META_COLORS.light}':'${THEME_META_COLORS.dark}';var ms=document.querySelectorAll('meta[name="theme-color"]');if(ms.length){for(var i=0;i<ms.length;i++){ms[i].setAttribute('content',c);}}else{var m=document.createElement('meta');m.name='theme-color';m.content=c;document.head.appendChild(m);}}catch(e){document.documentElement.dataset.theme='dark';document.documentElement.style.colorScheme='dark';}})();`;
