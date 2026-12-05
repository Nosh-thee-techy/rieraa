import { CloudRain, HandCoins, Lock, Satellite, Scale } from "lucide-react";
import { MarkGlyph } from "@/components/brand/marks";
import { almaMatrix, type ProductSlug } from "@/data/ecosystem";

/**
 * Three diagrams, drawn as SVG and themed with the page's CSS variables.
 *
 * Each has a wide and a tall composition, so the text stays readable from a
 * 360px phone to a large desktop. Strokes with `.draw` and shapes with `.pop`
 * animate once when the diagram scrolls into view (see globals.css).
 */

function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    if (line && `${line} ${word}`.length > max) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function Lines({
  text,
  x,
  y,
  max,
  className,
  lineHeight = 17,
  anchor,
}: {
  text: string;
  x: number;
  y: number;
  max: number;
  className: string;
  lineHeight?: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text x={x} y={y} className={className} textAnchor={anchor}>
      {wrap(text, max).map((line, index) => (
        <tspan key={line} x={x} dy={index === 0 ? 0 : lineHeight}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

function ArrowHead({ id }: { id: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M1 1.5 8.5 5 1 8.5" fill="none" stroke="context-stroke" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </marker>
  );
}

/* ------------------------------------------------------------------ */
/* ALMA: dual-trigger logic                                            */
/* ------------------------------------------------------------------ */

const recipients = ["Communities", "Responders", "Partners"];

function triggerRows() {
  // The matrix rows, in order: environmental (context), moisture (trigger 1), flood (trigger 2).
  return almaMatrix.map((row, index) => ({ ...row, isTrigger: index > 0, number: index }));
}

function DualTriggerWide() {
  const rows = triggerRows();
  const yc = [84, 196, 308];
  return (
    <svg viewBox="0 0 880 372" className="diagram hidden md:block" aria-hidden="true" focusable="false">
      <defs>
        <ArrowHead id="dt-arrow" />
      </defs>
      <text x="0" y="14" className="t-mono">Signal</text>
      <text x="318" y="14" className="t-mono" textAnchor="middle">Trigger</text>
      <text x="400" y="14" className="t-mono">Readiness move</text>
      <text x="744" y="14" className="t-mono">Received by</text>
      {rows.map((row, index) => {
        const y = yc[index];
        const stroke = row.isTrigger ? "var(--accent-text)" : "var(--fg-muted)";
        return (
          <g key={row.trigger} style={{ "--d": index } as React.CSSProperties}>
            <rect className="pop" x="0.75" y={y - 44} width="235" height="88" rx="4" fill="var(--surface)" stroke="var(--rule)" strokeWidth="1.5" />
            <text x="18" y={y - 12} className="t-title">{row.trigger}</text>
            <Lines text={row.watches} x={18} y={y + 10} max={30} className="t-sub" />
            {row.isTrigger ? (
              <path className="draw" pathLength={1} d={`M236 ${y}H298`} stroke={stroke} strokeWidth="2" fill="none" />
            ) : (
              <path className="pop" d={`M236 ${y}H306`} stroke={stroke} strokeWidth="2" strokeDasharray="4 5" fill="none" />
            )}
            {row.isTrigger ? (
              <g className="pop">
                <circle cx="318" cy={y} r="20" fill="var(--accent-text)" />
                <text x="318" y={y + 6} textAnchor="middle" style={{ fill: "var(--diagram-on-accent)", fontFamily: "var(--font-serif)", fontSize: 19, fontWeight: 600 }}>
                  {row.number}
                </text>
              </g>
            ) : (
              <circle className="pop" cx="318" cy={y} r="11" fill="none" stroke="var(--fg-muted)" strokeWidth="2" strokeDasharray="3 4" />
            )}
            <path
              className="draw"
              pathLength={1}
              d={`M${row.isTrigger ? 338 : 330} ${y}H396`}
              stroke={stroke}
              strokeWidth="2"
              fill="none"
              markerEnd="url(#dt-arrow)"
            />
            <rect className="pop" x="400.75" y={y - 44} width="267" height="88" rx="4" fill={row.isTrigger ? "var(--diagram-wash)" : "var(--surface)"} stroke={row.isTrigger ? "var(--accent-text)" : "var(--rule)"} strokeWidth="1.5" />
            <Lines text={row.readiness} x={418} y={y - 8} max={32} className="t-title" lineHeight={20} />
            <path className="draw" pathLength={1} d={`M668 ${y}H716`} stroke="var(--fg-muted)" strokeWidth="1.5" fill="none" />
          </g>
        );
      })}
      <path className="draw" pathLength={1} d="M716 84V308" stroke="var(--fg-muted)" strokeWidth="1.5" fill="none" style={{ "--d": 3 } as React.CSSProperties} />
      {recipients.map((name, index) => (
        <g key={name} className="pop" style={{ "--d": 4 + index } as React.CSSProperties}>
          <path d={`M716 ${126 + index * 70}H734`} stroke="var(--fg-muted)" strokeWidth="1.5" markerEnd="url(#dt-arrow)" fill="none" />
          <text x="744" y={131 + index * 70} className="t-title">{name}</text>
        </g>
      ))}
      <text x="318" y="362" className="t-mono" textAnchor="middle">Dashed: context</text>
    </svg>
  );
}

function DualTriggerTall() {
  const rows = triggerRows();
  return (
    <svg viewBox="0 0 340 748" className="diagram md:hidden" aria-hidden="true" focusable="false">
      <defs>
        <ArrowHead id="dt-arrow-tall" />
      </defs>
      {rows.map((row, index) => {
        const top = index * 216;
        const stroke = row.isTrigger ? "var(--accent-text)" : "var(--fg-muted)";
        return (
          <g key={row.trigger} style={{ "--d": index } as React.CSSProperties}>
            <rect className="pop" x="0.75" y={top + 0.75} width="338.5" height="72" rx="4" fill="var(--surface)" stroke="var(--rule)" strokeWidth="1.5" />
            <text x="16" y={top + 30} className="t-title">{row.trigger}</text>
            <Lines text={row.watches} x={16} y={top + 52} max={44} className="t-sub" />
            <path className="pop" d={`M40 ${top + 73}V${top + (row.isTrigger ? 86 : 94)}`} stroke={stroke} strokeWidth="2" strokeDasharray={row.isTrigger ? undefined : "4 5"} fill="none" />
            {row.isTrigger ? (
              <g className="pop">
                <circle cx="40" cy={top + 104} r="18" fill="var(--accent-text)" />
                <text x="40" y={top + 110} textAnchor="middle" style={{ fill: "var(--diagram-on-accent)", fontFamily: "var(--font-serif)", fontSize: 18, fontWeight: 600 }}>
                  {row.number}
                </text>
                <text x="70" y={top + 108} className="t-mono t-accent">Trigger {row.number}</text>
              </g>
            ) : (
              <g className="pop">
                <circle cx="40" cy={top + 104} r="10" fill="none" stroke="var(--fg-muted)" strokeWidth="2" strokeDasharray="3 4" />
                <text x="70" y={top + 108} className="t-mono">Context</text>
              </g>
            )}
            <path className="draw" pathLength={1} d={`M40 ${top + (row.isTrigger ? 122 : 116)}V${top + 132}`} stroke={stroke} strokeWidth="2" fill="none" markerEnd="url(#dt-arrow-tall)" />
            <rect className="pop" x="0.75" y={top + 136} width="338.5" height="60" rx="4" fill={row.isTrigger ? "var(--diagram-wash)" : "var(--surface)"} stroke={row.isTrigger ? "var(--accent-text)" : "var(--rule)"} strokeWidth="1.5" />
            <Lines text={row.readiness} x={16} y={top + (row.readiness.length > 40 ? 161 : 172)} max={40} className="t-title" lineHeight={19} />
          </g>
        );
      })}
      <path className="draw" pathLength={1} d="M170 629V668" stroke="var(--fg-muted)" strokeWidth="1.5" fill="none" markerEnd="url(#dt-arrow-tall)" style={{ "--d": 3 } as React.CSSProperties} />
      <text x="170" y="694" className="t-mono" textAnchor="middle">Received by</text>
      <text x="170" y="726" className="t-title" textAnchor="middle" style={{ "--d": 4 } as React.CSSProperties}>
        Communities · Responders · Partners
      </text>
    </svg>
  );
}

export function DualTriggerDiagram() {
  return (
    <figure className="m-0" data-reveal>
      <p className="sr-only">
        Diagram of ALMA&apos;s trigger logic. The environmental signal is context: it informs partners before the
        situation worsens. The moisture signal is trigger one: it shifts communities and institutions into proactive
        readiness. The flood signal is trigger two: it issues timely, actionable guidance. All three reach
        communities, responders, and partners.
      </p>
      <DualTriggerWide />
      <DualTriggerTall />
      <figcaption className="fine muted mt-5">
        Schematic of the trigger matrix on this page. It is a drawing of the logic, not a screenshot of a running system.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Aetheris: five-stage pipeline                                       */
/* ------------------------------------------------------------------ */

function StageNode({
  x,
  y,
  index,
  d,
  children,
}: {
  x: number;
  y: number;
  index: string;
  d: number;
  children: React.ReactNode;
}) {
  return (
    <g className="pop" style={{ "--d": d } as React.CSSProperties}>
      <circle cx={x} cy={y} r="27" fill="var(--surface)" stroke="var(--accent-text)" strokeWidth="2" />
      <g style={{ color: "var(--accent-text)" }}>{children}</g>
      <circle cx={x + 21} cy={y - 21} r="11" fill="var(--accent-text)" />
      <text x={x + 21} y={y - 17.2} textAnchor="middle" style={{ fill: "var(--diagram-on-accent)", fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 600 }}>
        {index}
      </text>
    </g>
  );
}

function PipelineWide() {
  return (
    <svg viewBox="0 0 900 330" className="diagram hidden md:block" aria-hidden="true" focusable="false">
      <defs>
        <ArrowHead id="pl-arrow" />
      </defs>
      {/* Tracks */}
      <path className="draw" pathLength={1} d="M87 165C140 165 150 88 213 88" stroke="var(--accent-text)" strokeWidth="2" fill="none" markerEnd="url(#pl-arrow)" style={{ "--d": 1 } as React.CSSProperties} />
      <path className="draw" pathLength={1} d="M87 165C140 165 150 242 213 242" stroke="var(--accent-text)" strokeWidth="2" fill="none" markerEnd="url(#pl-arrow)" style={{ "--d": 1 } as React.CSSProperties} />
      <path className="draw" pathLength={1} d="M267 88C340 88 350 165 428 165" stroke="var(--accent-text)" strokeWidth="2" fill="none" style={{ "--d": 3 } as React.CSSProperties} />
      <path className="draw" pathLength={1} d="M267 242C340 242 350 165 428 165" stroke="var(--accent-text)" strokeWidth="2" fill="none" style={{ "--d": 3 } as React.CSSProperties} />
      <path className="draw" pathLength={1} d="M472 165H538" stroke="var(--accent-text)" strokeWidth="2" fill="none" markerEnd="url(#pl-arrow)" style={{ "--d": 5 } as React.CSSProperties} />
      <path className="draw" pathLength={1} d="M712 165H786" stroke="var(--accent-text)" strokeWidth="2" fill="none" markerEnd="url(#pl-arrow)" style={{ "--d": 7 } as React.CSSProperties} />
      {/* Rejections */}
      <path className="pop" d="M450 187V246" stroke="var(--fg-muted)" strokeWidth="1.5" strokeDasharray="4 5" fill="none" style={{ "--d": 5 } as React.CSSProperties} />
      <g className="pop" style={{ "--d": 6 } as React.CSSProperties}>
        <path d="M443 250l14 14M457 250l-14 14" stroke="var(--fg-muted)" strokeWidth="2" strokeLinecap="round" />
        <text x="450" y="290" className="t-sub" textAnchor="middle">Sources disagree:</text>
        <text x="450" y="307" className="t-sub" textAnchor="middle">claim not accepted</text>
      </g>

      <StageNode x={60} y={165} index="01" d={0}>
        <Lock x={49} y={154} width={22} height={22} strokeWidth={1.75} />
      </StageNode>
      <text x="60" y="218" className="t-title" textAnchor="middle">Freeze</text>
      <text x="60" y="237" className="t-title" textAnchor="middle">the rule</text>

      <StageNode x={240} y={88} index="02" d={2}>
        <Satellite x={229} y={77} width={22} height={22} strokeWidth={1.75} />
      </StageNode>
      <text x="240" y="40" className="t-title" textAnchor="middle">Radar signs</text>
      <text x="240" y="22" className="t-mono" textAnchor="middle">No radar, no claim</text>

      <StageNode x={240} y={242} index="03" d={2}>
        <CloudRain x={229} y={231} width={22} height={22} strokeWidth={1.75} />
      </StageNode>
      <text x="240" y="296" className="t-title" textAnchor="middle">Second source</text>
      <text x="240" y="315" className="t-title" textAnchor="middle">corroborates</text>

      <g className="pop" style={{ "--d": 4 } as React.CSSProperties}>
        <path d="M450 143l22 22-22 22-22-22z" fill="var(--accent-text)" />
        <text x="450" y="124" className="t-title" textAnchor="middle">Both agree</text>
      </g>

      <g className="pop" style={{ "--d": 6 } as React.CSSProperties}>
        <rect x="542" y="121" width="170" height="88" rx="4" fill="var(--diagram-wash)" stroke="var(--accent-text)" strokeWidth="1.5" strokeDasharray="6 5" />
        <g style={{ color: "var(--accent-text)" }}>
          <Scale x={556} y={135} width={22} height={22} strokeWidth={1.75} />
        </g>
        <circle cx="690" cy="143" r="11" fill="var(--accent-text)" />
        <text x="690" y="146.8" textAnchor="middle" style={{ fill: "var(--diagram-on-accent)", fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 600 }}>04</text>
        <text x="556" y="182" className="t-title">Challenge window</text>
        <text x="556" y="199" className="t-sub">Open until finalization</text>
      </g>

      <StageNode x={818} y={165} index="05" d={8}>
        <HandCoins x={807} y={154} width={22} height={22} strokeWidth={1.75} />
      </StageNode>
      <text x="818" y="218" className="t-title" textAnchor="middle">Release</text>
      <text x="818" y="237" className="t-sub" textAnchor="middle">Once per claim,</text>
      <text x="818" y="254" className="t-sub" textAnchor="middle">testnet escrow</text>
    </svg>
  );
}

function PipelineTall() {
  return (
    <svg viewBox="0 0 340 690" className="diagram md:hidden" aria-hidden="true" focusable="false">
      <defs>
        <ArrowHead id="pl-arrow-tall" />
      </defs>
      <path className="draw" pathLength={1} d="M170 77C170 120 85 110 85 153" stroke="var(--accent-text)" strokeWidth="2" fill="none" markerEnd="url(#pl-arrow-tall)" style={{ "--d": 1 } as React.CSSProperties} />
      <path className="draw" pathLength={1} d="M170 77C170 120 255 110 255 153" stroke="var(--accent-text)" strokeWidth="2" fill="none" markerEnd="url(#pl-arrow-tall)" style={{ "--d": 1 } as React.CSSProperties} />
      <path className="draw" pathLength={1} d="M85 272C85 310 170 300 170 338" stroke="var(--accent-text)" strokeWidth="2" fill="none" style={{ "--d": 3 } as React.CSSProperties} />
      <path className="draw" pathLength={1} d="M255 272C255 310 170 300 170 338" stroke="var(--accent-text)" strokeWidth="2" fill="none" style={{ "--d": 3 } as React.CSSProperties} />
      <path className="draw" pathLength={1} d="M170 382V436" stroke="var(--accent-text)" strokeWidth="2" fill="none" markerEnd="url(#pl-arrow-tall)" style={{ "--d": 5 } as React.CSSProperties} />
      <path className="draw" pathLength={1} d="M170 530V584" stroke="var(--accent-text)" strokeWidth="2" fill="none" markerEnd="url(#pl-arrow-tall)" style={{ "--d": 7 } as React.CSSProperties} />
      <path className="pop" d="M192 360H232" stroke="var(--fg-muted)" strokeWidth="1.5" strokeDasharray="4 5" fill="none" style={{ "--d": 5 } as React.CSSProperties} />
      <g className="pop" style={{ "--d": 6 } as React.CSSProperties}>
        <path d="M236 353l14 14M250 353l-14 14" stroke="var(--fg-muted)" strokeWidth="2" strokeLinecap="round" />
        <text x="258" y="357" className="t-sub">Disagree:</text>
        <text x="258" y="373" className="t-sub">not accepted</text>
      </g>

      <StageNode x={170} y={50} index="01" d={0}>
        <Lock x={159} y={39} width={22} height={22} strokeWidth={1.75} />
      </StageNode>
      <text x="210" y="55" className="t-title">Freeze the rule</text>

      <StageNode x={85} y={184} index="02" d={2}>
        <Satellite x={74} y={173} width={22} height={22} strokeWidth={1.75} />
      </StageNode>
      <text x="85" y="234" className="t-title" textAnchor="middle">Radar signs</text>
      <text x="85" y="252" className="t-mono" textAnchor="middle">No radar, no claim</text>

      <StageNode x={255} y={184} index="03" d={2}>
        <CloudRain x={244} y={173} width={22} height={22} strokeWidth={1.75} />
      </StageNode>
      <text x="255" y="234" className="t-title" textAnchor="middle">Second source</text>
      <text x="255" y="252" className="t-title" textAnchor="middle">corroborates</text>

      <g className="pop" style={{ "--d": 4 } as React.CSSProperties}>
        <path d="M170 338l22 22-22 22-22-22z" fill="var(--accent-text)" />
        <text x="136" y="365" className="t-title" textAnchor="end">Both agree</text>
      </g>

      <g className="pop" style={{ "--d": 6 } as React.CSSProperties}>
        <rect x="50" y="440" width="240" height="90" rx="4" fill="var(--diagram-wash)" stroke="var(--accent-text)" strokeWidth="1.5" strokeDasharray="6 5" />
        <g style={{ color: "var(--accent-text)" }}>
          <Scale x={66} y={456} width={22} height={22} strokeWidth={1.75} />
        </g>
        <circle cx="268" cy="462" r="11" fill="var(--accent-text)" />
        <text x="268" y="465.8" textAnchor="middle" style={{ fill: "var(--diagram-on-accent)", fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 600 }}>04</text>
        <text x="66" y="502" className="t-title">Challenge window</text>
        <text x="66" y="519" className="t-sub">Open until finalization</text>
      </g>

      <StageNode x={170} y={616} index="05" d={8}>
        <HandCoins x={159} y={605} width={22} height={22} strokeWidth={1.75} />
      </StageNode>
      <text x="170" y="668" className="t-title" textAnchor="middle">Release</text>
      <text x="170" y="686" className="t-sub" textAnchor="middle">Once per claim, testnet escrow</text>
    </svg>
  );
}

export function PipelineDiagram() {
  return (
    <figure className="m-0" data-reveal>
      <p className="sr-only">
        Diagram of the five-stage Aetheris pipeline. Stage one freezes the rule. It then splits into two independent
        tracks: stage two, Sentinel-1 radar signs, with no claim if there is no radar signature, and stage three, a
        second source corroborates. The tracks meet at a gate that passes only when both agree; if the sources
        disagree the claim is not accepted. Stage four is the challenge window, open until finalization. Stage five
        is a release, once per claim, from a testnet escrow.
      </p>
      <PipelineWide />
      <PipelineTall />
      <figcaption className="fine muted mt-5">
        Schematic of the claim path. The release shown is a sandbox testnet escrow, not a production payout rail.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* How the three products connect                                      */
/* ------------------------------------------------------------------ */

const loopNodes: Record<ProductSlug, { x: number; y: number; name: string }> = {
  alma: { x: 200, y: 66, name: "ALMA" },
  elma: { x: 70, y: 268, name: "ELMA" },
  aetheris: { x: 330, y: 268, name: "Aetheris" },
};

function LoopBadge({ x, y, label, active, d }: { x: number; y: number; label: string; active: boolean; d: number }) {
  return (
    <g className="pop" style={{ "--d": d } as React.CSSProperties}>
      <circle cx={x} cy={y} r="15" fill={active ? "var(--loop-accent)" : "var(--loop-surface)"} stroke={active ? "var(--loop-accent)" : "var(--fg-muted)"} strokeWidth="1.5" />
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        style={{
          fill: active ? "var(--loop-on-accent)" : "var(--fg)",
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          fontWeight: 600,
        }}
      >
        {label}
      </text>
    </g>
  );
}

export function LoopDiagram({ emphasis, tone = "color" }: { emphasis?: ProductSlug; tone?: "color" | "bright" }) {
  const on = (slugs: ProductSlug[]) => (emphasis ? slugs.includes(emphasis) : true);
  const edge = (active: boolean) => (active ? "var(--loop-accent)" : "var(--fg-muted)");

  return (
    <figure className="m-0" data-reveal>
      <p className="sr-only">
        Diagram: ALMA, ELMA, and Aetheris arranged as a triangle. Link 01 joins ELMA and ALMA. Link 02 joins Aetheris
        and ALMA. Link 03 runs from ELMA out to people. At the centre, 04 is the shared proof ledger that all three
        connect to.
      </p>
      <svg viewBox="0 0 400 404" className="diagram" aria-hidden="true" focusable="false">
        <defs>
          <ArrowHead id="loop-arrow" />
        </defs>
        {/* Product-to-product links */}
        <path className="draw" pathLength={1} d="M97.3 226.1 172.7 107.9" stroke={edge(on(["elma", "alma"]))} strokeWidth="2.5" fill="none" style={{ "--d": 1 } as React.CSSProperties} />
        <path className="draw" pathLength={1} d="M302.7 226.1 227.3 107.9" stroke={edge(on(["aetheris", "alma"]))} strokeWidth="2.5" fill="none" style={{ "--d": 2 } as React.CSSProperties} />
        {/* Spokes to the shared ledger */}
        <path className="pop" d="M200 116V180" stroke="var(--fg-muted)" strokeWidth="1.5" strokeDasharray="4 5" fill="none" style={{ "--d": 4 } as React.CSSProperties} />
        <path className="pop" d="M114.7 245.6 180.3 212.8" stroke="var(--fg-muted)" strokeWidth="1.5" strokeDasharray="4 5" fill="none" style={{ "--d": 4 } as React.CSSProperties} />
        <path className="pop" d="M285.3 245.6 219.7 212.8" stroke="var(--fg-muted)" strokeWidth="1.5" strokeDasharray="4 5" fill="none" style={{ "--d": 4 } as React.CSSProperties} />
        {/* Last mile */}
        <path className="draw" pathLength={1} d="M70 318V366" stroke={edge(on(["elma"]))} strokeWidth="2.5" fill="none" markerEnd="url(#loop-arrow)" style={{ "--d": 3 } as React.CSSProperties} />
        <text x="70" y="392" className="t-mono" textAnchor="middle">People</text>

        {(Object.keys(loopNodes) as ProductSlug[]).map((slug, index) => {
          const node = loopNodes[slug];
          const active = emphasis === slug;
          return (
            <g key={slug} className="pop" style={{ "--d": index } as React.CSSProperties}>
              <circle
                cx={node.x}
                cy={node.y}
                r="50"
                fill={active ? "var(--loop-accent)" : "var(--loop-surface)"}
                stroke={active ? "var(--loop-accent)" : "var(--fg)"}
                strokeWidth="1.5"
              />
              <svg x={node.x - 19} y={node.y - 34} width="38" height="38" viewBox="0 0 48 48" style={{ color: "var(--loop-on-accent)" }}>
                <MarkGlyph name={slug} tone={active ? "mono" : tone} />
              </svg>
              <text
                x={node.x}
                y={node.y + 26}
                textAnchor="middle"
                style={{
                  fill: active ? "var(--loop-on-accent)" : "var(--fg)",
                  fontFamily: "var(--font-serif)",
                  fontSize: 17,
                  fontWeight: 600,
                }}
              >
                {node.name}
              </text>
            </g>
          );
        })}

        <LoopBadge x={135} y={167} label="01" active={on(["elma", "alma"])} d={1} />
        <LoopBadge x={265} y={167} label="02" active={on(["aetheris", "alma"])} d={2} />
        <LoopBadge x={70} y={340} label="03" active={on(["elma"])} d={3} />
        <g className="pop" style={{ "--d": 4 } as React.CSSProperties}>
          <circle cx="200" cy="203" r="23" fill="var(--loop-surface)" stroke="var(--fg)" strokeWidth="1.5" />
          <text x="200" y="208" textAnchor="middle" style={{ fill: "var(--fg)", fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600 }}>
            04
          </text>
          <text x="200" y="246" className="t-mono" textAnchor="middle">Proof</text>
        </g>
      </svg>
    </figure>
  );
}
