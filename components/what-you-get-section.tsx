import { Button } from "@/components/ui/button"

const steps = [
  { number: "01", text: "30 minutes to understand your problem" },
  { number: "02", text: "3 days to build your automation" },
  { number: "03", text: "30 minutes to show you how it works" },
  { number: "04", text: "1 day for tweaks" },
  { number: "05", text: "30 days support if it breaks" },
]

export function WhatYouGetSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-[#1c5775] text-center mb-20">What You Get</h2>

        <div className="relative space-y-8">
          {/* Vertical connecting line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#0cc0df] via-[#0cc0df] to-transparent" />

          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative flex items-start gap-6 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Node dot */}
              <div className="relative z-10 flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0cc0df] to-[#0aa8c5] flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform duration-300 group-hover:shadow-[0_0_20px_rgba(12,192,223,0.6)]">
                  {step.number}
                </div>
              </div>

              {/* Content card */}
              <div className="flex-1 glass-card rounded-2xl p-6 group-hover:shadow-xl transition-all duration-300 group-hover:translate-x-2">
                <p className="text-lg md:text-xl text-[#1c5775] font-medium">{step.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center space-y-8">
          <Button
            size="lg"
            className="bg-gradient-to-r from-[#0cc0df] to-[#0aa8c5] text-white px-8 py-6 text-lg rounded-full hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(12,192,223,0.5)]"
          >
            Get Started
          </Button>
        </div>
      </div>
    </section>
  )
}
