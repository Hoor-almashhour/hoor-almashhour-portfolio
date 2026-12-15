/** sessionStorage key that marks the intro as already shown in this browser session. */
export const INTRO_STORAGE_KEY = "intro-seen";

/** Attribute set on <html> before first paint when the intro should be skipped. */
export const INTRO_SEEN_ATTR = "data-intro-seen";

/**
 * Inline script (runs in <head>, before paint). On the first view of the
 * session it records the visit; on every later view it flags <html> so CSS
 * hides the intro immediately, with no flash.
 */
export const introScript = `try{if(sessionStorage.getItem("${INTRO_STORAGE_KEY}")){document.documentElement.setAttribute("${INTRO_SEEN_ATTR}","")}else{sessionStorage.setItem("${INTRO_STORAGE_KEY}","1")}}catch(e){}`;

/** Set on <html> while the intro is on screen, so the page's background rain can pause. */
export const INTRO_ACTIVE_ATTR = "data-intro-active";
