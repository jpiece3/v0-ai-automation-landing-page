import { Button } from "@/components/ui/button"
import { FlowDiagram } from "@/components/flow-diagram"
import { ParticleNetwork } from "@/components/particle-network"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
      {/* Particle Network Background */}
      <ParticleNetwork />

      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0cc0df]/5 via-transparent to-[#0cc0df]/10 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-12">
        <div className="space-y-6 animate-fade-in-up">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-[#1c5775] tracking-tight">
            Simple Flows for
            <br />
            Simple Folks
          </h1>
          <p className="text-xl md:text-2xl text-[#1c5775]/70 font-light max-w-2xl mx-auto">
            One week. One hour of your time. One automation that saves you hours every month.
          </p>
        </div>

        <div className="py-12 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <FlowDiagram />
        </div>

        <div className="animate-fade-in-up space-y-6" style={{ animationDelay: "0.4s" }}>
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-[#0cc0df]/10 to-[#0cc0df]/5 border border-[#0cc0df]/20 backdrop-blur-sm">
            <span className="text-[#1c5775]/60 text-sm font-medium">One-time setup</span>
            <div className="h-4 w-px bg-[#0cc0df]/30" />
            <span className="text-4xl font-bold text-[#0cc0df]">$397</span>
          </div>

          <div className="mt-8">
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#0cc0df] to-[#0aa8c5] text-white px-8 py-6 text-lg rounded-full hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(12,192,223,0.5)]"
            >
              Book Discovery Call
            </Button>
          </div>

          <div className="pt-4">
            <p className="text-sm text-[#1c5775]/50 font-medium">Built using Gumloop, by a Gumloop Expert</p>
          </div>
        </div>
      </div>
    </section>
  )
}
