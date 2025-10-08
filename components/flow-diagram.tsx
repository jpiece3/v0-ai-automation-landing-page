"use client"

import { useEffect, useState } from "react"

export function FlowDiagram() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="relative w-full max-w-3xl mx-auto h-48 flex items-center justify-center">
      <svg className="w-full h-full" viewBox="0 0 800 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Connection lines with animated flow */}
        <line
          x1="150"
          y1="100"
          x2="350"
          y2="100"
          stroke="#0cc0df"
          strokeWidth="3"
          strokeDasharray="10 5"
          className={mounted ? "animate-flow" : ""}
          style={{ strokeDashoffset: 1000 }}
        />
        <line
          x1="450"
          y1="100"
          x2="650"
          y2="100"
          stroke="#0cc0df"
          strokeWidth="3"
          strokeDasharray="10 5"
          className={mounted ? "animate-flow" : ""}
          style={{ strokeDashoffset: 1000, animationDelay: "0.5s" }}
        />

        {/* Node 1 - Input */}
        <g className="animate-pulse-glow">
          <circle cx="100" cy="100" r="40" fill="#0cc0df" opacity="0.2" />
          <circle cx="100" cy="100" r="30" fill="#0cc0df" />
          <text x="100" y="105" textAnchor="middle" fill="white" fontSize="14" fontWeight="600">
            Input
          </text>
        </g>

        {/* Node 2 - Process */}
        <g className="animate-pulse-glow" style={{ animationDelay: "0.7s" }}>
          <circle cx="400" cy="100" r="40" fill="#0cc0df" opacity="0.2" />
          <circle cx="400" cy="100" r="30" fill="#0cc0df" />
          <text x="400" y="105" textAnchor="middle" fill="white" fontSize="14" fontWeight="600">
            Process
          </text>
        </g>

        {/* Node 3 - Output */}
        <g className="animate-pulse-glow" style={{ animationDelay: "1.4s" }}>
          <circle cx="700" cy="100" r="40" fill="#0cc0df" opacity="0.2" />
          <circle cx="700" cy="100" r="30" fill="#0cc0df" />
          <text x="700" y="105" textAnchor="middle" fill="white" fontSize="14" fontWeight="600">
            Output
          </text>
        </g>

        {/* Arrow markers */}
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#0cc0df" />
          </marker>
        </defs>
        <line x1="340" y1="100" x2="360" y2="100" stroke="#0cc0df" strokeWidth="3" markerEnd="url(#arrowhead)" />
        <line x1="640" y1="100" x2="660" y2="100" stroke="#0cc0df" strokeWidth="3" markerEnd="url(#arrowhead)" />
      </svg>
    </div>
  )
}
