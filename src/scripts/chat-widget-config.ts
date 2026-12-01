/**
 * Shared by the page loader in ChatWidget.astro and the lazily loaded chat module.
 * The inline script at the end of Head.astro reads the same storage key and breakpoint.
 */
export const UI_STORAGE_KEY = "ggx.docs.chat.ui.v1";
/** At and above this width the panel docks beside the page; below it, it overlays the page. */
export const DOCK_QUERY = "(min-width: 64rem)";
