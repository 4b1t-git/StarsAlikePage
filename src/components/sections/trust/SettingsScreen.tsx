import type { CSSProperties, ReactNode } from "react";
import { fourPointStar } from "@/lib/star";

/*
 * SettingsScreen: the app's Ajustes screen (SettingsScreen.kt at the app's
 * current main) scrolled to what it lets a person decide: share usage data or
 * not, read the policy, clear this phone, erase everything, delete the
 * account. Depiction only, with the demo account.
 *
 * One SVG on the phone's own 411dp canvas, with the app's measurements, type,
 * glyphs (SettingsGlyphs.kt) and colors, so it stays sharp at any width and
 * needs no JavaScript. Only the part above the horizon line of the section is
 * drawn; the frame hides the rest. On reveal the usage data switch slides from
 * on, the app's default, to off (globals.css, `data-switch`), and then the
 * danger zone opens as it does in the app: its chevron turns and its three
 * rows unfold, pushing the sign out button down (`data-danger`).
 */

const WIDTH = 411;
const HEIGHT = 923;

const CARD_X = 18;
const CARD_WIDTH = WIDTH - CARD_X * 2;
const CARD_END = CARD_X + CARD_WIDTH;

const INK = "#ffffff";
const DANGER = "#D88282";

const SERIF = "var(--font-serif)";
const SANS = "var(--font-sans)";
const PIXEL = "var(--font-pixel)";

/* The app's sky shows through its translucent cards. These stars are placed
   clear of every label, so none of them reads as a bullet or a speck. */
const SKY = [
  {
    size: 0.9,
    opacity: 0.22,
    d: "M266 110h.01M315.8 168h.01M295.3 321h.01M394.7 268h.01M168.7 378h.01M343.4 227h.01M52.5 589h.01M404.8 324h.01M212 128h.01M84.8 200h.01M20.4 266.6h.01M303 439h.01M378.5 98.7h.01M159.5 9.5h.01M250 378h.01M141.4 210h.01M178 432.6h.01M183 86.5h.01M348.3 98h.01M204.3 374.5h.01M302.5 389.4h.01M362 587.6h.01M160.4 28.2h.01M176.5 215.3h.01M340.7 383.7h.01M167 197h.01M58 205h.01",
  },
  {
    size: 1.3,
    opacity: 0.32,
    d: "M290.6 215.3h.01M321 293h.01M362 122.3h.01M280.3 137h.01M376 432.3h.01M384 574.6h.01M229 14.8h.01M381.7 137.5h.01M378 223h.01M329.7 14h.01M293.6 298h.01M196.3 149.8h.01M21 359.3h.01",
  },
  {
    size: 1.8,
    opacity: 0.45,
    d: "M169 583h.01M360 515h.01M11.6 539.4h.01M9.6 130h.01M125 112.5h.01",
  },
];

type Glyph = { lines: readonly string[]; spark?: string; slash?: string };

/** Height of a danger zone row, and of the three of them unfolded. */
const DANGER_ROW = 71;
const DANGER_ROWS = DANGER_ROW * 3;
const DANGER_MOTION = { "--danger-rows": `${DANGER_ROWS + 10}px` } as CSSProperties;

const GLYPHS = {
  privacy: {
    lines: ["M12 3.4l6.6 2.6v5.4c0 4.3-2.8 7.8-6.6 9.2-3.8-1.4-6.6-4.9-6.6-9.2V6Z"],
    spark:
      "M12 8.6C12.66 10.94 12.66 10.94 15 11.6C12.66 12.26 12.66 12.26 12 14.6C11.34 12.26 11.34 12.26 9 11.6C11.34 10.94 11.34 10.94 12 8.6Z",
  },
  danger: {
    lines: [
      "M12 3.4l6.6 2.6v5.4c0 4.3-2.8 7.8-6.6 9.2-3.8-1.4-6.6-4.9-6.6-9.2V6Z",
      "M12 8.3v4.6",
    ],
    spark: "M10.85 15.9a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z",
  },
  forgetDevice: {
    lines: [
      "M13.4 4.5H7.1a1.6 1.6 0 0 0-1.6 1.6v11.8a1.6 1.6 0 0 0 1.6 1.6h6.3",
      "M11 12h9",
      "M17 9l3 3-3 3",
    ],
  },
  deleteActivity: {
    lines: [
      "M4.8 7h14.4",
      "M9.8 7V5.2h4.4V7",
      "M6.8 7l.9 11.8a1.6 1.6 0 0 0 1.6 1.5h5.4a1.6 1.6 0 0 0 1.6-1.5L17.2 7",
    ],
    spark:
      "M12 11.1C12.5 12.89 12.5 12.89 14.3 13.4C12.5 13.9 12.5 13.9 12 15.7C11.49 13.9 11.49 13.9 9.7 13.4C11.49 12.89 11.49 12.89 12 11.1Z",
  },
  deleteAccount: {
    lines: [
      "M8.7 8.6a3.3 3.3 0 1 0 6.6 0a3.3 3.3 0 1 0 -6.6 0Z",
      "M5.6 19.6c.8-3.3 3.3-5.3 6.4-5.3s5.6 2 6.4 5.3",
    ],
    slash: "M4.2 4.2L19.8 19.8",
  },
} satisfies Record<string, Glyph>;

const CHEVRON = "M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z";

/** Draws a 24 unit glyph at `size`, centered on (cx, cy). */
function At({ cx, cy, size, children }: { cx: number; cy: number; size: number; children: ReactNode }) {
  return (
    <g transform={`translate(${cx - size / 2} ${cy - size / 2}) scale(${size / 24})`}>{children}</g>
  );
}

function GlyphIcon({ glyph, color, spark }: { glyph: Glyph; color: string; spark: string }) {
  return (
    <>
      <g fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
        {glyph.lines.map((d) => (
          <path key={d} d={d} />
        ))}
        {glyph.slash ? <path d={glyph.slash} stroke={spark} /> : null}
      </g>
      {glyph.spark ? <path d={glyph.spark} fill={spark} /> : null}
    </>
  );
}

/** A settings row: icon tile, title, up to two lines of detail, trailing. */
function Row({
  y,
  height,
  glyph,
  title,
  detail = [],
  danger = false,
  trailing,
}: {
  y: number;
  height: number;
  glyph: Glyph;
  title: string;
  detail?: readonly string[];
  danger?: boolean;
  trailing?: ReactNode;
}) {
  const middle = y + height / 2;
  // Title and detail lines are 24dp tall, 1dp apart, centered as a block.
  const titleCenter = detail.length === 0 ? middle : y + 23;

  return (
    <g>
      <rect
        x={CARD_X + 14.25}
        y={middle - 14.75}
        width={29.5}
        height={29.5}
        rx={7.75}
        fill={danger ? "#FF5252" : INK}
        fillOpacity={danger ? 0.08 : 0.04}
        stroke={danger ? "#FF5252" : INK}
        strokeOpacity={danger ? 0.25 : 0.1}
        strokeWidth={0.5}
      />
      <At cx={CARD_X + 29} cy={middle} size={18}>
        <GlyphIcon
          glyph={glyph}
          color={danger ? DANGER : "rgb(255 255 255 / 0.65)"}
          spark={danger ? DANGER : "#40E0D0"}
        />
      </At>
      <text
        x={CARD_X + 56}
        y={titleCenter + 5}
        fontFamily={SERIF}
        fontSize={14.5}
        fontWeight={500}
        letterSpacing={-0.15}
        fill={danger ? "#E8A5A5" : INK}
        fillOpacity={danger ? 1 : 0.92}
      >
        {title}
      </text>
      {detail.map((line, index) => (
        <text
          key={line}
          x={CARD_X + 56}
          y={titleCenter + 25 + index * 24 + 4}
          fontFamily={SANS}
          fontSize={11.5}
          fill={INK}
          fillOpacity={0.46}
        >
          {line}
        </text>
      ))}
      {trailing ?? (
        <At cx={CARD_END - 24} cy={middle} size={20}>
          <path d={CHEVRON} fill={INK} fillOpacity={0.2} />
        </At>
      )}
    </g>
  );
}

/** SettingsSwitch.kt: 48 by 28dp. Off is an outline holding a small dot; on
 *  fills with the accent and the dot grows into a disc carrying a star. */
const SWITCH = { width: 48, height: 28, offX: 14, onX: 34, offR: 7, onR: 11 } as const;

/** What the slide animation needs (globals.css, `data-switch`): how far a
 *  thumb travels between the two ends, and how much the disc outgrows the dot. */
const SWITCH_MOTION = {
  "--thumb-travel": `${SWITCH.onX - SWITCH.offX}px`,
  "--thumb-grow": SWITCH.onR / SWITCH.offR,
} as CSSProperties;

function UsageSwitch({ y }: { y: number }) {
  const middle = SWITCH.height / 2;
  return (
    <g
      transform={`translate(${CARD_END - 14 - SWITCH.width} ${y - middle})`}
      style={SWITCH_MOTION}
    >
      <rect
        data-switch="on-track"
        width={SWITCH.width}
        height={SWITCH.height}
        rx={middle}
        fill="#40E0D0"
      />
      <g data-switch="on-thumb">
        <circle cx={SWITCH.onX} cy={middle} r={SWITCH.onR} fill="#050505" />
        <path d={fourPointStar(SWITCH.onX, middle, 5, 0.18)} fill="#40E0D0" />
      </g>
      <rect
        data-switch="off-track"
        x={0.75}
        y={0.75}
        width={46.5}
        height={26.5}
        rx={13.25}
        fill="none"
        stroke={INK}
        strokeOpacity={0.32}
        strokeWidth={1.5}
      />
      <circle
        data-switch="off-thumb"
        cx={SWITCH.offX}
        cy={middle}
        r={SWITCH.offR}
        fill={INK}
        fillOpacity={0.55}
      />
    </g>
  );
}

export default function SettingsScreen() {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="absolute inset-0 size-full"
      style={DANGER_MOTION}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="ajustes-avatar">
          <stop offset="0" stopColor="#C69EB6" />
          <stop offset="0.5" stopColor="#6C4378" />
          <stop offset="1" stopColor="#2A1A3A" />
        </radialGradient>
        {/* The list scrolls under the pinned profile card. */}
        <clipPath id="ajustes-lista">
          <rect y={204} width={WIDTH} height={HEIGHT - 204} />
        </clipPath>
      </defs>

      <rect width={WIDTH} height={HEIGHT} fill="#050505" />
      {SKY.map((layer) => (
        <path
          key={layer.size}
          d={layer.d}
          stroke={INK}
          strokeOpacity={layer.opacity}
          strokeWidth={layer.size}
          strokeLinecap="round"
        />
      ))}

      {/* Status bar */}
      <g fill={INK}>
        <text x={17} y={32} fontFamily={SANS} fontSize={14}>
          9:41
        </text>
        <At cx={361.5} cy={27} size={15}>
          <path d="M12.01 21.49 23.64 7C23.19 6.66 18.71 3 12 3S.81 6.66.36 7l11.63 14.49.01.01z" />
        </At>
        <At cx={379} cy={27} size={15.5}>
          <path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z" />
        </At>
      </g>

      {/* Top bar */}
      <circle
        cx={32}
        cy={84}
        r={17.75}
        fill={INK}
        fillOpacity={0.04}
        stroke={INK}
        strokeOpacity={0.14}
        strokeWidth={0.5}
      />
      <At cx={32} cy={84} size={18}>
        <path
          d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"
          fill={INK}
          fillOpacity={0.7}
        />
      </At>
      <text
        x={66}
        y={91.5}
        fontFamily={SERIF}
        fontSize={22}
        fontStyle="italic"
        letterSpacing={-0.2}
        fill={INK}
        fillOpacity={0.92}
      >
        Ajustes
      </text>

      {/* Profile card */}
      <rect
        x={CARD_X + 0.25}
        y={118.25}
        width={CARD_WIDTH - 0.5}
        height={71.5}
        rx={11.75}
        fill={INK}
        fillOpacity={0.025}
        stroke={INK}
        strokeOpacity={0.1}
        strokeWidth={0.5}
      />
      <circle cx={54} cy={154} r={21.5} fill="url(#ajustes-avatar)" stroke={INK} strokeOpacity={0.12} />
      <text x={54} y={160.5} textAnchor="middle" fontFamily={SERIF} fontSize={18} fontWeight={600} fill={INK}>
        A
      </text>
      <text
        x={90}
        y={160}
        fontFamily={SERIF}
        fontSize={17}
        fontWeight={500}
        letterSpacing={-0.15}
        fill={INK}
        fillOpacity={0.92}
      >
        Alex
      </text>
      <At cx={CARD_END - 23} cy={154} size={18}>
        <path d={CHEVRON} fill={INK} fillOpacity={0.28} />
      </At>

      {/* La app, from its usage data row down */}
      <g clipPath="url(#ajustes-lista)">
        <rect
          x={CARD_X + 0.25}
          y={160}
          width={CARD_WIDTH - 0.5}
          height={204.75}
          rx={11.75}
          fill={INK}
          fillOpacity={0.025}
          stroke={INK}
          strokeOpacity={0.1}
          strokeWidth={0.5}
        />
        <path
          d={`M${CARD_X + 56} 218H${CARD_END}M${CARD_X + 56} 313H${CARD_END}`}
          stroke={INK}
          strokeOpacity={0.08}
          strokeWidth={0.5}
        />
      </g>
      <Row
        y={218}
        height={95}
        glyph={GLYPHS.privacy}
        title="Compartir datos de uso"
        detail={["Nos ayudan a mejorar la app.", "Nunca incluyen lo que escribes."]}
        trailing={<UsageSwitch y={265.5} />}
      />
      <Row y={313} height={52} glyph={GLYPHS.privacy} title="Política de Privacidad" />

      {/* Zona peligrosa, open */}
      <rect
        x={CARD_X + 0.25}
        y={387.25}
        width={CARD_WIDTH - 0.5}
        height={43.5}
        rx={9.75}
        fill="none"
        stroke={DANGER}
        strokeOpacity={0.25}
        strokeWidth={0.5}
      />
      <g opacity={0.7}>
        <At cx={CARD_X + 21} cy={409} size={14}>
          <GlyphIcon glyph={GLYPHS.danger} color={DANGER} spark={DANGER} />
        </At>
        <text x={CARD_X + 36} y={413} fontFamily={PIXEL} fontSize={13} letterSpacing={3} fill={DANGER}>
          ZONA PELIGROSA
        </text>
        <g data-danger="chevron">
          <At cx={CARD_END - 22} cy={409} size={16}>
            <path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z" fill={DANGER} />
          </At>
        </g>
      </g>
      <g data-danger="rows">
        <rect
          x={CARD_X + 0.25}
          y={441.25}
          width={CARD_WIDTH - 0.5}
          height={DANGER_ROWS - 0.5}
          rx={11.75}
          fill="#FF5252"
          fillOpacity={0.04}
          stroke={DANGER}
          strokeOpacity={0.15}
          strokeWidth={0.5}
        />
        <path
          d={`M${CARD_X + 56} ${441 + DANGER_ROW}H${CARD_END}M${CARD_X + 56} ${441 + DANGER_ROW * 2}H${CARD_END}`}
          stroke={INK}
          strokeOpacity={0.08}
          strokeWidth={0.5}
        />
        <Row
          y={441}
          height={DANGER_ROW}
          danger
          glyph={GLYPHS.forgetDevice}
          title="Borrar los datos de este teléfono"
          detail={["Quita la copia guardada aquí y cierra la sesión"]}
        />
        <Row
          y={441 + DANGER_ROW}
          height={DANGER_ROW}
          danger
          glyph={GLYPHS.deleteActivity}
          title="Borrar toda mi actividad"
          detail={["Borra todo tu contenido · no se puede deshacer"]}
        />
        <Row
          y={441 + DANGER_ROW * 2}
          height={DANGER_ROW}
          danger
          glyph={GLYPHS.deleteAccount}
          title="Eliminar cuenta"
          detail={["Borra tus datos y tu cuenta de forma permanente"]}
        />
      </g>

      {/* The sign out button, pushed down by the open zone */}
      <g data-danger="below">
        <rect
          x={CARD_X + 0.25}
          y={441 + DANGER_ROWS + 14.25}
          width={CARD_WIDTH - 0.5}
          height={52}
          rx={9.75}
          fill="#FF5252"
          fillOpacity={0.08}
          stroke="#FF5252"
          strokeOpacity={0.2}
          strokeWidth={0.5}
        />
        <text
          x={WIDTH / 2}
          y={441 + DANGER_ROWS + 45}
          textAnchor="middle"
          fontFamily={SANS}
          fontSize={14}
          fontWeight={600}
          fill="#FF8A8A"
        >
          Cerrar Sesión
        </text>
      </g>
    </svg>
  );
}
