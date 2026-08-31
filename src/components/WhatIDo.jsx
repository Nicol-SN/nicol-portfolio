const areas = [
  {
    number: "01",
    title: "Technology",
    description:
      "Building websites, experimenting with software, working with databases, and creating technical projects with hardware and IoT.",
    skills: ["Web Development", "Java", "React", "MySQL", "ESP32", "IoT"],
  },
  {
    number: "02",
    title: "Creative",
    description:
      "Creating digital content, designing promotional material, managing social media, and turning ideas into something people can see.",
    skills: ["Canva", "Content", "Social Media", "Marketing", "CapCut", "Design"],
  },
  {
    number: "03",
    title: "People",
    description:
      "Organizing events, communicating with teams and guests, coordinating activities, and helping turn plans into real experiences.",
    skills: ["Event Organization", "Communication", "Teamwork", "Coordination"],
  },
]

function WhatIDo() {
  return (
    <section
      id="what-i-do"
      className="bg-[#f5f3ef] px-6 py-28 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Label */}
        <div className="mb-16 flex items-center gap-4">
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#d95d39]">
            02 — What I Do
          </span>

          <span className="h-px w-16 bg-[#171717]/20"></span>
        </div>

        {/* Intro */}
        <div className="mb-20 max-w-3xl">
          <h2 className="text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            More than
            <span className="text-[#d95d39]"> one thing.</span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-[#6b6b6b] sm:text-xl">
            I enjoy working across different areas, learning new skills
            and figuring out where I can be useful.
          </p>
        </div>

        {/* Cards */}
        <div className="grid border-t border-[#171717]/15 md:grid-cols-3">

          {areas.map((area) => (
            <div
              key={area.number}
              className="group border-b border-[#171717]/15 px-0 py-10 transition-colors duration-300 md:border-b-0 md:border-r md:px-8 md:py-12 first:md:pl-0 last:md:border-r-0 last:md:pr-0"
            >

              {/* Number */}
              <p className="text-sm font-medium text-[#d95d39]">
                {area.number}
              </p>

              {/* Title */}
              <h3 className="mt-8 text-4xl font-bold tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl">
                {area.title}
              </h3>

              {/* Description */}
              <p className="mt-6 max-w-sm leading-7 text-[#6b6b6b]">
                {area.description}
              </p>

              {/* Skills */}
              <div className="mt-8 flex flex-wrap gap-2">
                {area.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#171717]/15 px-3 py-1.5 text-xs font-medium text-[#4a4a4a] transition-colors duration-300 group-hover:border-[#d95d39]/40"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Arrow */}
              <div className="mt-10 text-2xl text-[#171717]/30 transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#d95d39]">
                →
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default WhatIDo