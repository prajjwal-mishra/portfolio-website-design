"use client"

/*
  Signature element. A stylized event-pipeline schematic:
  three ingest nodes -> stream bus -> agent / eval fan-out -> serve.
  Amber packets travel the paths via CSS offset-path; frozen when
  the user prefers reduced motion (see globals.css).
*/

const BUS = "M 84 100 L 236 100"
const IN_TOP = "M 24 40 L 56 40 Q 68 40 72 52 L 84 100"
const IN_MID = "M 24 100 L 84 100"
const IN_BOT = "M 24 160 L 56 160 Q 68 160 72 148 L 84 100"
const OUT_AGENT = "M 236 100 Q 252 100 258 86 L 268 60"
const OUT_EVAL = "M 236 100 Q 252 100 258 114 L 268 140"
const SERVE_A = "M 288 52 L 322 52 Q 334 52 336 66 L 340 100"
const SERVE_B = "M 288 148 L 322 148 Q 334 148 336 134 L 340 100"

const PACKET_ROUTE_1 = `${IN_TOP} ${BUS.replace("M 84 100 ", "")} ${OUT_AGENT.replace("M 236 100 ", "")}`

export function PipelineSchematic() {
  return (
    <div aria-hidden="true" className="select-none">
      <svg viewBox="0 0 372 200" className="w-full h-auto">
        {/* faint alignment grid */}
        {[40, 100, 160].map((y) => (
          <line key={y} x1="12" y1={y} x2="360" y2={y} stroke="rgb(154 167 191 / 0.07)" strokeWidth="1" />
        ))}

        {/* paths */}
        <path d={IN_TOP} className="schematic-stroke" />
        <path d={IN_MID} className="schematic-stroke" />
        <path d={IN_BOT} className="schematic-stroke" />
        <path d={BUS} className="schematic-stroke" strokeWidth="3" stroke="rgb(86 200 255 / 0.55)" />
        <path d={OUT_AGENT} className="schematic-stroke" />
        <path d={OUT_EVAL} className="schematic-stroke" />
        <path d={SERVE_A} className="schematic-stroke" />
        <path d={SERVE_B} className="schematic-stroke" />

        {/* ingest nodes */}
        <rect x="8" y="30" width="20" height="20" rx="3" className="schematic-node" />
        <rect x="8" y="90" width="20" height="20" rx="3" className="schematic-node" />
        <rect x="8" y="150" width="20" height="20" rx="3" className="schematic-node" />

        {/* agent + eval nodes */}
        <circle cx="278" cy="52" r="11" className="schematic-node" />
        <circle cx="278" cy="148" r="11" className="schematic-node" />

        {/* serve endpoint */}
        <rect x="340" y="88" width="24" height="24" rx="12" fill="rgb(255 180 84 / 0.14)" stroke="#FFB454" strokeWidth="1.5" />
        <circle cx="352" cy="100" r="3.5" fill="#FFB454" />

        {/* labels */}
        <text x="8" y="24" className="schematic-label">
          INGEST
        </text>
        <text x="128" y="92" className="schematic-label">
          STREAM BUS
        </text>
        <text x="262" y="34" className="schematic-label">
          AGENTS
        </text>
        <text x="266" y="176" className="schematic-label">
          EVALS
        </text>
        <text x="320" y="148" className="schematic-label">
          SERVE
        </text>

        {/* traveling packets */}
        <circle r="3" className="packet packet-path" style={{ offsetPath: `path("${PACKET_ROUTE_1}")` }} />
        <circle
          r="2.5"
          className="packet packet-path p2"
          style={{ offsetPath: `path("${IN_BOT} ${BUS.replace("M 84 100 ", "")} ${OUT_EVAL.replace("M 236 100 ", "")}")` }}
        />
        <circle r="2.5" className="packet packet-path p3" style={{ offsetPath: `path("${IN_MID} ${OUT_AGENT.replace("M 236 100 ", "")}")` }} />
      </svg>
    </div>
  )
}
