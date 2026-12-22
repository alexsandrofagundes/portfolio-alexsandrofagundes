const nodes = [
  { x: 240, y: 52, width: 150, title: "APIs REST", detail: "serviços e contratos" },
  { x: 110, y: 101, width: 154, title: "Saúde e seguros", detail: "sistemas essenciais" },
  { x: 370, y: 101, width: 154, title: "Mercado financeiro", detail: "ambientes críticos" },
  { x: 82, y: 178, width: 144, title: "C# · .NET", detail: "aplicações corporativas" },
  { x: 398, y: 178, width: 144, title: "Node.js · TypeScript", detail: "BFF e integração" },
  { x: 164, y: 267, width: 156, title: "ERP · Fiscal", detail: "processos empresariais" },
  { x: 316, y: 267, width: 156, title: "RH · Folha", detail: "rotinas e automação" },
] as const;

const connections = [
  "M 240 72 L 240 149",
  "M 178 120 L 201 150",
  "M 302 150 L 325 120",
  "M 154 178 L 171 178",
  "M 309 178 L 326 178",
  "M 211 203 L 196 248",
  "M 269 203 L 284 248",
] as const;

const flowDots = [
  { cx: 240, cy: 110 },
  { cx: 188, cy: 133 },
  { cx: 319, cy: 133 },
  { cx: 162, cy: 178 },
  { cx: 318, cy: 178 },
  { cx: 204, cy: 224 },
  { cx: 276, cy: 224 },
] as const;

export function IntegrationDiagram() {
  return (
    <figure className="integration-panel border-border bg-surface/80 rounded-xl border p-4 sm:p-6">
      <p className="text-accent font-mono text-xs font-medium tracking-[0.16em] uppercase">
        Integração de sistemas
      </p>
      <svg
        role="img"
        aria-labelledby="integration-diagram-title"
        aria-describedby="integration-diagram-description"
        viewBox="0 0 480 310"
        className="integration-diagram mt-3 w-full"
      >
        <title id="integration-diagram-title">Integração entre sistemas e domínios</title>
        <desc id="integration-diagram-description">
          Diagrama conectando APIs REST, C# e .NET, Node.js e TypeScript, saúde e seguros, mercado
          financeiro, ERP e fiscal, recursos humanos e folha de pagamento.
        </desc>
        <g aria-hidden="true">
          {connections.map((path) => (
            <path key={path} className="integration-connection" d={path} />
          ))}
          {flowDots.map((dot, index) => (
            <circle
              key={`${dot.cx}-${dot.cy}`}
              className="integration-flow-dot"
              cx={dot.cx}
              cy={dot.cy}
              r="3.5"
              style={{ animationDelay: `${index * 0.24}s` }}
            />
          ))}
          {nodes.map((node) => (
            <g
              key={node.title}
              className="integration-node"
              transform={`translate(${node.x} ${node.y})`}
            >
              <rect x={-node.width / 2} y="-19" width={node.width} height="38" rx="6" />
              <text className="integration-node-title" x="0" y="-3">
                {node.title}
              </text>
              <text className="integration-node-detail" x="0" y="11">
                {node.detail}
              </text>
            </g>
          ))}
          <g className="integration-node integration-node-center" transform="translate(240 178)">
            <rect x="-69" y="-29" width="138" height="58" rx="8" />
            <text className="integration-center-title" x="0" y="-2">
              Integrações
            </text>
            <text className="integration-node-detail" x="0" y="15">
              APIs · BFF · sistemas
            </text>
          </g>
        </g>
      </svg>
      <figcaption className="text-muted border-border mt-2 border-t pt-4 font-mono text-xs leading-relaxed">
        Conectando tecnologias e domínios com soluções corporativas que funcionam na prática.
      </figcaption>
    </figure>
  );
}
