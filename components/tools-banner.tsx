const tools = [
  "Gumloop",
  "Google Suite",
  "Airtable",
  "Slack",
  "Notion",
  "Apollo",
  "Email",
  "SMS",
  "Webhooks",
  "PDF Processing",
  "Word Documents",
  "Claude",
  "ChatGPT",
  "Perplexity",
  "Grok",
  "YouTube",
]

export function ToolsBanner() {
  // Duplicate tools array for seamless loop
  const duplicatedTools = [...tools, ...tools]

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="mb-12 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-[#1c5775]">Powered By Your Favorite Tools</h2>
      </div>

      <div className="relative">
        {/* Gradient overlays for fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="flex gap-6 animate-scroll hover:[animation-play-state:paused]">
          {duplicatedTools.map((tool, index) => (
            <div
              key={`${tool}-${index}`}
              className="flex-shrink-0 glass-card rounded-xl px-8 py-4 hover:scale-105 transition-transform duration-300 hover:shadow-lg"
            >
              <span className="text-lg font-semibold text-[#1c5775] whitespace-nowrap">{tool}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
