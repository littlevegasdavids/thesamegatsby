// The localStorage key for the visitor's light/dark choice. Its own module so
// the server layout's head script and the client toggle share it: a constant
// exported from a "use client" file reaches a server component as a client
// reference, not as the string.
export const THEME_KEY = "dg-theme";

// The release kit's route. Its posts and stories are always drawn dark, so the
// page is always dark too, whatever the visitor chose.
export const ALWAYS_DARK_PATH = "/kit";

// Sets the colour mode before first paint, so a light visitor never sees a
// dark flash: the saved choice, or else the device's setting. The release kit
// always draws dark, so its page always is. Dark is tokens.css's default, which
// also covers a visitor without JavaScript. The root layout inlines it in
// <head>; tests/theme-toggle.test.ts runs it.
export const MODE_SCRIPT = `(function(){try{var d=document.documentElement,s=localStorage.getItem("${THEME_KEY}");d.dataset.theme=location.pathname.indexOf("${ALWAYS_DARK_PATH}")===0?"dark":s==="light"||s==="dark"?s:matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}catch(e){}})()`;
