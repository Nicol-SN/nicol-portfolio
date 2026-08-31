const education = [
  {
    period: "2024 — 2025",
    institution: "SLIIT",
    qualification: "BSc (Hons) in Computer Science",
    detail: "Completed First Year",
    description:
      "Studied computer science fundamentals, programming, software development and related technical subjects during my first year.",
  },
  {
    period: "Completed",
    institution: "BCI",
    qualification: "Certificate in IT",
    detail: "Information Technology",
    description:
      "Completed a certificate program covering fundamental information technology concepts and practical computer skills.",
  },
  {
    period: "Completed up to Level 4",
    institution: "Aquinas College",
    qualification: "Diploma in English",
    detail: "English Language",
    description:
      "Completed studies up to Level 4, developing written and spoken English communication skills.",
  },
]

function Education() {
  return (
    <section
      id="education"
      className="bg-[#f5f3ef] px-6 py-28 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Label */}
        <div className="mb-16 flex items-center gap-4">
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#d95d39]">
            07 — Education
          </span>

          <span className="h-px w-16 bg-[#171717]/20"></span>
        </div>

        {/* Heading */}
        <div className="mb-20 max-w-3xl">
          <h2 className="text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            Learning doesn't
            <span className="text-[#d95d39]"> stop here.</span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-[#6b6b6b] sm:text-xl">
            My formal education is only part of the story. A lot of my
            learning has also happened through projects, events and
            hands-on experience.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="border-t border-[#171717]/15">

          {education.map((item, index) => (
            <article
              key={item.institution}
              className="grid gap-8 border-b border-[#171717]/15 py-12 lg:grid-cols-[0.3fr_0.7fr]"
            >

              {/* Period */}
              <div>
                <p className="text-sm font-medium text-[#d95d39]">
                  {item.period}
                </p>
              </div>

              {/* Content */}
              <div>

                <div className="flex items-start justify-between gap-6">

                  <div>
                    <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                      {item.institution}
                    </h3>

                    <p className="mt-2 text-lg font-medium text-[#6b6b6b]">
                      {item.qualification}
                    </p>
                  </div>

                  <span className="hidden text-2xl text-[#171717]/15 sm:block">
                    0{index + 1}
                  </span>

                </div>

                <p className="mt-2 text-sm font-medium text-[#d95d39]">
                  {item.detail}
                </p>

                <p className="mt-6 max-w-2xl leading-7 text-[#6b6b6b]">
                  {item.description}
                </p>

              </div>

            </article>
          ))}

        </div>

        {/* Academic Results */}
        <div className="mt-24">

          <div className="mb-10">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#d95d39]">
              Academic Results
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {/* O/L */}
            <div className="bg-[#171717] p-8 text-[#f5f3ef] sm:p-10">

              <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#f5f3ef]/40">
                G.C.E. Ordinary Level
              </p>

              <div className="mt-8 flex items-end gap-4">

                <span className="text-7xl font-bold leading-none tracking-[-0.06em] text-[#d95d39]">
                  8A
                </span>

                <span className="pb-1 text-lg text-[#f5f3ef]/50">
                  + 1B
                </span>

              </div>

              <p className="mt-6 max-w-sm leading-7 text-[#f5f3ef]/60">
                Eight A passes and one B pass at G.C.E. Ordinary Level.
              </p>

            </div>

            {/* A/L */}
            <div className="border border-[#171717]/15 p-8 sm:p-10">

              <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#6b6b6b]">
                G.C.E. Advanced Level
              </p>

              <div className="mt-8 flex items-end gap-4">

                <span className="text-7xl font-bold leading-none tracking-[-0.06em] text-[#d95d39]">
                  3S
                </span>

                <span className="pb-1 text-lg text-[#6b6b6b]">
                  Physical Science
                </span>

              </div>

              <p className="mt-6 max-w-sm leading-7 text-[#6b6b6b]">
                Three S passes in the Physical Science stream at
                G.C.E. Advanced Level.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Education