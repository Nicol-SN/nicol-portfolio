const experiences = [
  {
    period: "2026 — Present",
    organization: "IEEE IAS Student Branch Chapter of SLIIT",
    role: "Editor / Webmaster · EXCOM",
    description:
  "Selected to serve on the chapter's Executive Committee, with responsibility for the chapter's digital presence and communications. Currently managing the chapter's social media platforms while contributing to website, design, content and promotional activities.",
    responsibilities: [
  "Social media management",
  "Web management",
  "Content creation",
  "Digital design",
  "Marketing",
  "Communications",
],
  },
  {
    period: "2026 — Present",
    organization: "JamborIEEE",
    role: "Design Team Member",
    description:
  "Currently contributing to the design team for JamborIEEE, a collaborative IEEE event involving Student Branches from multiple universities, including SLIIT.",
    responsibilities: [
      "Graphic design",
      "Social media content",
      "Team collaboration",
    ],
  },
  {
    period: "2025 — Present",
    organization: "IEEE",
    role: "Volunteer & Event Team Member",
    description:
      "Built experience through volunteering across multiple IEEE events, contributing to event organization, design, promotion, communication and team activities.",
    responsibilities: [
      "Event organization",
      "Design",
      "Marketing",
      "Communication",
      "Teamwork",
    ],
  },
]

const selectedEvents = [
  {
    name: "Path to Internship '26",
    role: "Event & Social Media",
    organization: "IEEE IAS Student Branch Chapter of SLIIT",
  },
  {
    name: "Industry 360",
    role: "Media, Content & Coordination",
    organization: "IEEE IAS Student Branch Chapter of SLIIT",
  },
  {
    name: "Innovelec",
    role: "Design Team Member",
    organization: "IEEE PES Student Branch Chapter of SLIIT",
  },
  {
    name: "IEEE Day",
    role: "Organizing Team Member",
    organization: "IEEE Student Branch of SLIIT",
  },
  {
    name: "LeadSpring",
    role: "Design Team Member",
    organization: "IEEE IAS & PES Student Branch Chapters of SLIIT",
  },
  {
    name: "Disrupt Asia 2025",
    role: "IEEE Global Volunteer",
    organization: "Representing SLIIT IEEE",
  },
]

function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#f5f3ef] px-6 py-28 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Label */}
        <div className="mb-16 flex items-center gap-4">
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#d95d39]">
            04 — Experience
          </span>

          <span className="h-px w-16 bg-[#171717]/20"></span>
        </div>

        {/* Heading */}
        <div className="mb-20 grid gap-8 lg:grid-cols-[1fr_1fr]">

          <h2 className="max-w-xl text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            Learning by
            <span className="text-[#d95d39]"> doing.</span>
          </h2>

          <p className="max-w-xl self-end text-lg leading-8 text-[#6b6b6b]">
            My experience has grown through volunteering, event work,
            creative projects and gradually taking on more responsibility
            within IEEE.
          </p>

        </div>

        {/* Experience Timeline */}
        <div className="border-t border-[#171717]/15">

          {experiences.map((experience, index) => (
            <article
              key={experience.organization + experience.role}
              className="grid gap-8 border-b border-[#171717]/15 py-12 lg:grid-cols-[0.3fr_0.7fr]"
            >

              {/* Period */}
              <div>
                <p className="text-sm font-medium text-[#d95d39]">
                  {experience.period}
                </p>
              </div>

              {/* Content */}
              <div>

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">

                  <div>
                    <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                      {experience.organization}
                    </h3>

                    <p className="mt-2 text-base font-medium text-[#6b6b6b]">
                      {experience.role}
                    </p>
                  </div>

                  <span className="text-2xl text-[#171717]/20">
                    0{index + 1}
                  </span>

                </div>

                <p className="mt-6 max-w-2xl leading-7 text-[#6b6b6b]">
                  {experience.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {experience.responsibilities.map((responsibility) => (
                    <span
                      key={responsibility}
                      className="rounded-full border border-[#171717]/15 px-3 py-1.5 text-xs font-medium text-[#4a4a4a]"
                    >
                      {responsibility}
                    </span>
                  ))}
                </div>

              </div>

            </article>
          ))}

        </div>

        {/* Selected Events */}
        <div className="mt-24">

          <div className="mb-10">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#d95d39]">
              Selected Events
            </p>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-[#6b6b6b]">
              Some of the events and initiatives I've contributed to
              through IEEE volunteering and organizing.
            </p>
          </div>

          <div className="border-t border-[#171717]/15">

            {selectedEvents.map((event, index) => (
              <div
                key={event.name}
                className="grid gap-4 border-b border-[#171717]/15 py-7 sm:grid-cols-[0.1fr_0.4fr_0.5fr] sm:items-center"
              >

                <span className="text-sm text-[#d95d39]">
                  0{index + 1}
                </span>

                <div>
                  <h3 className="text-xl font-bold">
                    {event.name}
                  </h3>

                  <p className="mt-1 text-sm text-[#6b6b6b]">
                    {event.role}
                  </p>
                </div>

                <p className="text-sm text-[#6b6b6b] sm:text-right">
                  {event.organization}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  )
}

export default Experience