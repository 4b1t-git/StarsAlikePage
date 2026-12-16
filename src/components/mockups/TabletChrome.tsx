import NavRail from "@/components/NavRail";
import { SystemBars } from "@/components/ui/DeviceFrame";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import { TABLET_H, TABLET_W } from "./canvas";

/**
 * The tablet's status bar, gesture handle and navigation rail, drawn above the
 * showcase screens on their 960 × 600 dp canvas and kept still while a screen
 * changes, as in the app. The last 44 dp of the screen fade into its
 * background, so the handle never crosses a line of text.
 */
export default function TabletChrome({ activeIndex }: { activeIndex: number }) {
  return (
    <ScaledCanvas width={TABLET_W} height={TABLET_H} className="pointer-events-none">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[44px] bg-linear-to-t from-cosmos-void from-50% to-transparent"
      />
      <SystemBars device="tablet" />
      <NavRail activeIndex={activeIndex} height={TABLET_H} inCanvas />
    </ScaledCanvas>
  );
}
