import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="relative py-20 px-6">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <Button
          size="lg"
          className="bg-gradient-to-r from-[#0cc0df] to-[#0aa8c5] text-white px-10 py-7 text-xl rounded-full hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(12,192,223,0.5)]"
        >
          Book Your Automation
        </Button>

        <div className="flex items-center justify-center gap-8 text-[#1c5775]">
          <a
            href="#examples"
            className="text-lg font-medium hover:text-[#0cc0df] transition-colors duration-300 relative group"
          >
            Examples
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#0cc0df] group-hover:w-full transition-all duration-300" />
          </a>
          <span className="text-[#1c5775]/30">|</span>
          <a
            href="#contact"
            className="text-lg font-medium hover:text-[#0cc0df] transition-colors duration-300 relative group"
          >
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#0cc0df] group-hover:w-full transition-all duration-300" />
          </a>
        </div>

        <div className="pt-8 text-[#1c5775]/50 text-sm">© 2025 AI Automation. Simple flows for simple folks.</div>
      </div>
    </footer>
  )
}
