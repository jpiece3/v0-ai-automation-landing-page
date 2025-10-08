const examples = [
  {
    title: "Form to Database",
    flow: "Form submission → Database → Email",
  },
  {
    title: "File Processing",
    flow: "New file → Extract data → Spreadsheet",
  },
  {
    title: "Calendar Automation",
    flow: "Calendar booking → Confirmation → Prep docs",
  },
  {
    title: "Email Routing",
    flow: "Incoming email → Categorize → Route to team",
  },
]

export function ExamplesSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-bold text-[#1c5775] text-center mb-20">Examples</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {examples.map((example, index) => (
            <div
              key={example.title}
              className="glass-card rounded-2xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group animate-fade-in-up hover:shadow-[0_10px_40px_rgba(12,192,223,0.3)]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-2xl font-bold text-[#1c5775] mb-4">{example.title}</h3>
              <div className="flex items-center gap-3 text-[#0cc0df] font-medium text-lg">
                {example.flow.split(" → ").map((step, i, arr) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="group-hover:scale-110 transition-transform duration-300">{step}</span>
                    {i < arr.length - 1 && (
                      <svg
                        className="w-6 h-6 flex-shrink-0 group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
