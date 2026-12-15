import React, { useEffect, useState } from "react";
import { Shield, FileText, CheckCircle, ArrowRight, Server, Wifi, Cpu, Lock, Layers } from "lucide-react";

// Slide 1: APDF Compliance Engine (WCAG Accessibility)
export function APDFComplianceVisual() {
  const [activeItem, setActiveItem] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const itemInterval = setInterval(() => {
      setActiveItem((prev) => (prev + 1) % 4);
    }, 2500);

    const progressInterval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 100);

    return () => {
      clearInterval(itemInterval);
      clearInterval(progressInterval);
    };
  }, []);

  const parsingSteps = [
    { label: "Parse DOM Tree", status: "Completed" },
    { label: "Analyze Color Contrast", status: "Verifying" },
    { label: "Generate Alt Text Nodes", status: "Queued" },
    { label: "Injected PDF Tags (Tag-Structure)", status: "Queued" }
  ];

  return (
    <div className="w-full h-full bg-[#0a0a0a] border border-neutral-900 rounded-xl p-5 flex flex-col justify-between font-mono text-[10px] text-neutral-300 relative overflow-hidden select-none">
      {/* Background Decorative Tech Grid Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center border-b border-neutral-900 pb-2.5 z-10">
        <div className="flex items-center space-x-2">
          <FileText className="w-3.5 h-3.5 text-white animate-pulse" />
          <span className="text-[9px] text-neutral-400 font-bold tracking-widest uppercase">PARSER_LOGS_v2.09</span>
        </div>
        <div className="text-[8px] px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-white font-semibold">
          WCAG 2.2 Compliant
        </div>
      </div>

      {/* Body visualization */}
      <div className="grid grid-cols-12 gap-3.5 items-center my-auto z-10">
        {/* Left half: Parsing Steps */}
        <div className="col-span-7 space-y-2">
          {parsingSteps.map((step, idx) => (
            <div
              key={idx}
              className={`p-2 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                activeItem === idx
                  ? "bg-neutral-900 border-white text-white shadow-md shadow-white/5"
                  : "bg-neutral-950/60 border-neutral-900 text-neutral-500"
              }`}
            >
              <div className="flex items-center space-x-1.5">
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    activeItem === idx ? "bg-white animate-ping" : "bg-neutral-800"
                  }`}
                />
                <span>{step.label}</span>
              </div>
              <span className={`text-[8px] uppercase tracking-wide font-semibold ${
                activeItem === idx ? "text-white" : "text-neutral-600"
              }`}>
                {activeItem === idx ? "ACTIVE" : idx < activeItem ? "DONE" : "PENDING"}
              </span>
            </div>
          ))}
        </div>

        {/* Right half: Output Sandbox Matrix Visualizer */}
        <div className="col-span-5 h-[130px] bg-neutral-950 border border-neutral-900 rounded-xl p-3 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between text-[8px] text-neutral-500 pb-1.5 border-b border-neutral-900">
            <span>PDF_TAG_TREE</span>
            <span className="text-white">SYS_OK</span>
          </div>

          <div className="flex-1 flex flex-col justify-center space-y-1 py-2 font-mono text-[8px]">
            <div className="text-neutral-400 font-semibold">&lt;Document&gt;</div>
            <div className="pl-2.5 text-neutral-500">&lt;Header_1&gt; "Core Services" &lt;/Header_1&gt;</div>
            <div className="pl-2.5 text-neutral-500">&lt;Paragraph&gt; "We build next-gen..." &lt;/Paragraph&gt;</div>
            <div className="pl-2.5 text-neutral-500">&lt;Figure alt="Network diagram"&gt; &lt;/Figure&gt;</div>
            <div className="text-neutral-400 font-semibold">&lt;/Document&gt;</div>
          </div>

          {/* Core progress tracker */}
          <div className="space-y-1.5 pt-1.5 border-t border-neutral-900">
            <div className="flex justify-between items-center text-[7px] text-neutral-400">
              <span>ACCESSIBILITY VERIFICATION</span>
              <span className="font-bold text-white">{progress}%</span>
            </div>
            <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-100 ease-out rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer log details */}
      <div className="flex justify-between items-center border-t border-neutral-900 pt-2 z-10 text-[8px] text-neutral-500 font-mono">
        <span>ISO-9001 STATUS: FULL_PASS</span>
        <span>ERRORS: 0</span>
      </div>
    </div>
  );
}

// Slide 2: ANDP Network Zoning (Secure Routing)
export function ANDPNetworkZoningVisual() {
  const [pulsePos, setPulsePos] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulsePos((prev) => (prev >= 100 ? 0 : prev + 2.5));
    }, 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-[#0a0a0a] border border-neutral-900 rounded-xl p-5 flex flex-col justify-between font-mono text-[10px] text-neutral-300 relative overflow-hidden select-none">
      {/* Background Decorative Tech Grid Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center border-b border-neutral-900 pb-2.5 z-10">
        <div className="flex items-center space-x-2">
          <Shield className="w-3.5 h-3.5 text-white animate-pulse" />
          <span className="text-[9px] text-neutral-400 font-bold tracking-widest uppercase">ZONING_CONTROLLER</span>
        </div>
        <div className="text-[8px] px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-white font-semibold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
          ACTIVE DEPLOYMENT
        </div>
      </div>

      {/* Body visualization with custom animated dynamic SVG network topology */}
      <div className="relative flex-1 flex items-center justify-center py-2.5 my-auto z-10">
        <svg className="w-full h-[120px]" viewBox="0 0 300 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Connection paths */}
          <path d="M 40,60 H 110" stroke="#222" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 110,60 L 170,30" stroke="#333" strokeWidth="1.5" />
          <path d="M 110,60 L 170,90" stroke="#333" strokeWidth="1.5" />
          <path d="M 170,30 H 250" stroke="#333" strokeWidth="1.5" />
          <path d="M 170,90 H 250" stroke="#333" strokeWidth="1.5" />

          {/* Animated data packet traveling the path */}
          <circle
            cx={40 + (pulsePos / 100) * 70}
            cy="60"
            r="3"
            fill="#fff"
            className="shadow-sm shadow-white"
          />
          {pulsePos > 50 && (
            <>
              <circle
                cx={110 + ((pulsePos - 50) / 50) * 60}
                cy={60 - ((pulsePos - 50) / 50) * 30}
                r="3"
                fill="#fff"
              />
              <circle
                cx={110 + ((pulsePos - 50) / 50) * 60}
                cy={60 + ((pulsePos - 50) / 50) * 30}
                r="3.5"
                fill="#fff"
                className="opacity-75"
              />
            </>
          )}

          {/* Public Network Zone */}
          <circle cx="40" cy="60" r="14" fill="#0c0c0c" stroke="#333" strokeWidth="1.5" />
          <text x="40" y="63" fill="#666" fontSize="8" fontFamily="monospace" textAnchor="middle">WAN</text>

          {/* DMZ Firewall Zone Node */}
          <circle cx="110" cy="60" r="16" fill="#111" stroke="#fff" strokeWidth="1" className="animate-pulse" />
          <text x="110" y="63" fill="#fff" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">DMZ</text>

          {/* Secure Web/Application Layer node */}
          <circle cx="170" cy="30" r="14" fill="#0c0c0c" stroke="#333" strokeWidth="1.5" />
          <text x="170" y="33" fill="#888" fontSize="8" fontFamily="monospace" textAnchor="middle">CORE</text>

          {/* Isolated Compiler/Sandbox Node */}
          <circle cx="170" cy="90" r="14" fill="#0c0c0c" stroke="#333" strokeWidth="1.5" />
          <text x="170" y="93" fill="#888" fontSize="8" fontFamily="monospace" textAnchor="middle">SAND</text>

          {/* Highly secure private database vault zone node */}
          <circle cx="250" cy="30" r="14" fill="#111" stroke="#fff" strokeWidth="1.5" />
          <text x="250" y="33" fill="#fff" fontSize="8" fontFamily="monospace" textAnchor="middle">DB</text>
          
          <circle cx="250" cy="90" r="14" fill="#0c0c0c" stroke="#333" strokeWidth="1.5" />
          <text x="250" y="93" fill="#888" fontSize="8" fontFamily="monospace" textAnchor="middle">VAULT</text>
        </svg>

        {/* Real-time stats overlay */}
        <div className="absolute right-0 bottom-0 bg-neutral-950 border border-neutral-900 rounded-lg p-2 font-mono text-[7.5px] text-neutral-400 space-y-0.5">
          <div className="flex justify-between space-x-4">
            <span>PACKET INGRESS:</span>
            <span className="text-white">998 KB/S</span>
          </div>
          <div className="flex justify-between space-x-4">
            <span>PACKET EGRESS:</span>
            <span className="text-white">1,024 KB/S</span>
          </div>
          <div className="flex justify-between space-x-4">
            <span>ZONING ISOLATION:</span>
            <span className="text-white">100.0% SECURE</span>
          </div>
        </div>
      </div>

      {/* Footer log details */}
      <div className="flex justify-between items-center border-t border-neutral-900 pt-2 z-10 text-[8px] text-neutral-500 font-mono">
        <span>ROUTING METRIC: 12ms LATENCY</span>
        <span>ENCRYPTION: AES_256_GCM</span>
      </div>
    </div>
  );
}

// Slide 3: Digital Publication Matrix (EPUB Compliance)
export function DigitalPublicationMatrixVisual() {
  const [layoutMode, setLayoutMode] = useState("Standard");

  useEffect(() => {
    const interval = setInterval(() => {
      setLayoutMode((prev) => (prev === "Standard" ? "Dynamic Reflow" : "Standard"));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-[#0a0a0a] border border-neutral-900 rounded-xl p-5 flex flex-col justify-between font-mono text-[10px] text-neutral-300 relative overflow-hidden select-none">
      {/* Background Decorative Tech Grid Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center border-b border-neutral-900 pb-2.5 z-10">
        <div className="flex items-center space-x-2">
          <Layers className="w-3.5 h-3.5 text-white animate-pulse" />
          <span className="text-[9px] text-neutral-400 font-bold tracking-widest uppercase">EPUB_LAYOUT_VALIDATOR</span>
        </div>
        <div className="text-[8px] px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-white font-semibold">
          REFRESH: AUTO
        </div>
      </div>

      {/* Body visualization representing multi-column layout guides and reflow testing */}
      <div className="grid grid-cols-12 gap-3.5 my-auto items-center z-10">
        {/* Left segment: Live preview frame */}
        <div className="col-span-8 bg-neutral-950 border border-neutral-900 rounded-xl p-3 h-[130px] flex flex-col justify-between relative overflow-hidden">
          {/* Simulated digital e-reader frame */}
          <div className="flex justify-between items-center border-b border-neutral-900/60 pb-1.5 text-[7px] text-neutral-500">
            <span>PREVIEW_SCREEN_1</span>
            <span className="text-white uppercase font-bold">{layoutMode}</span>
          </div>

          {/* Dynamic grid layout displaying compliance block rendering */}
          <div className="flex-1 grid grid-cols-2 gap-2.5 py-2">
            {/* Column 1 */}
            <div className="space-y-1.5 border-r border-neutral-900 pr-1.5">
              <div className="h-2 bg-neutral-800 rounded w-5/6 animate-pulse" />
              <div className="h-1 bg-neutral-900 rounded w-full" />
              <div className="h-1 bg-neutral-900 rounded w-full" />
              <div className="h-1 bg-neutral-900 rounded w-11/12" />
              <div className="h-4 bg-neutral-900/30 border border-neutral-900 rounded w-full flex items-center justify-center text-[6px] text-neutral-600">
                IMAGE_PLACEHOLDER
              </div>
            </div>
            {/* Column 2 */}
            <div className="space-y-1.5">
              <div className="h-2 bg-neutral-800 rounded w-2/3" />
              <div className="h-1 bg-neutral-900 rounded w-full" />
              <div className="h-1 bg-neutral-900 rounded w-full" />
              <div className="h-1 bg-neutral-900 rounded w-5/6" />
              <div className="h-1 bg-neutral-900 rounded w-4/5" />
              <div className="h-1.5 bg-neutral-900 rounded w-1/2" />
            </div>
          </div>

          {/* Margins indicator */}
          <div className="flex justify-between items-center text-[7px] text-neutral-400 border-t border-neutral-900 pt-1.5">
            <span>MARGINS: FIXED_0.8in</span>
            <span>FONT: SAN-SERIF</span>
          </div>
        </div>

        {/* Right segment: Controls & metrics */}
        <div className="col-span-4 space-y-2.5 text-[8px]">
          <div className="p-2 rounded-lg bg-neutral-950 border border-neutral-900 space-y-1">
            <span className="text-neutral-500 uppercase font-bold block">FORMAT MATRIX</span>
            <div className="flex justify-between text-neutral-300">
              <span>CSS Rules:</span>
              <span className="text-white">100% Valid</span>
            </div>
            <div className="flex justify-between text-neutral-300">
              <span>Reflow:</span>
              <span className="text-white">Fluid</span>
            </div>
          </div>

          <div className="p-2 rounded-lg bg-neutral-950 border border-neutral-900 space-y-1">
            <span className="text-neutral-500 uppercase font-bold block">METRIC METERS</span>
            <div className="flex justify-between text-neutral-300">
              <span>Audited:</span>
              <span className="text-white font-mono">10.4M +</span>
            </div>
            <div className="flex justify-between text-neutral-300">
              <span>Schema:</span>
              <span className="text-white">IDPF-3</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer log details */}
      <div className="flex justify-between items-center border-t border-neutral-900 pt-2 z-10 text-[8px] text-neutral-500 font-mono">
        <span>SPECIFICATION: EPUB 3.3 STANDARD</span>
        <span>VALIDATOR: EPUBCHECK_SECURE</span>
      </div>
    </div>
  );
}
