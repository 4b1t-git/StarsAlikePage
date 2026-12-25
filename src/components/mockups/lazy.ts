/**
 * The one place the device renders are loaded from. The hero, the
 * constellation scene and the personalization showcase all load the same
 * screens on demand. A bundler cuts one chunk per `import()` it finds, so the
 * same screen imported from three files was shipped, fetched and parsed three
 * times. Every lazy load goes through these, and each render is one chunk.
 *
 *   const TabletHome = dynamic(() => loadTabletScreens().then((m) => m.TabletHome), { ssr: false });
 */
export const loadTabletScreens = () => import("./TabletScreens");
export const loadPhoneScreens = () => import("./PhoneScreens");
export const loadLibraryScreens = () => import("./LibraryScreens");
export const loadTabletChrome = () => import("./TabletChrome");
export const loadPhoneChrome = () => import("./PhoneChrome");
export const loadPhoneConstellation = () => import("./PhoneConstellation");
export const loadTabletConstellation = () => import("@/components/ConstellationMockup");
