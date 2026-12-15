import NavRail from "@/components/NavRail";
import { SystemBars } from "@/components/ui/DeviceFrame";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import { TABLET_H, TABLET_W } from "./canvas";

/**
 * The tablet's status bar, gesture handle and navigation rail, drawn above the
 * showcase screens on their 960 × 600 dp canvas and kept still while a screen
 * changes, as in the app.
 */
export default function TabletChrome({ activeIndex }: { activeIndex: number }) {
  return (
    <ScaledCanvas width={TABLET_W} height={TABLET_H} className="pointer-events-none">
      <SystemBars device="tablet" />
      <NavRail activeIndex={activeIndex} height={TABLET_H} inCanvas />
    </ScaledCanvas>
  );
}
