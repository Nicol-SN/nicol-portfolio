const skillGroups = [
  {
    number: "01",
    title: "Web & Technology",
    description:
      "Hands-on experience building websites and working with modern web technologies through academic, freelance and personal projects.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "MySQL",
      "Git & GitHub",
      "Arduino",
      "ESP32",
      "Blynk IoT",
    ],
  },
  {
    number: "02",
    title: "Design & Digital Media",
    description:
      "Experience creating visual content for events, social media and digital communication, with a strong interest in creative work.",
    skills: [
      "Canva",
      "Graphic Design",
      "Social Media Design",
      "Content Creation",
      "CapCut",
      "Video Editing",
      "Social Media Management",
    ],
  },
  {
    number: "03",
    title: "Communication & Content",
    description:
      "Strong English communication skills with experience creating content, working with teams and communicating through event and digital platforms.",
    skills: [
      "English Communication",
      "Content Writing",
      "Copywriting",
      "Presentation",
      "Team Communication",
      "Customer Communication",
    ],
  },
  {
    number: "04",
    title: "Organization & Office",
    description:
      "Experience organizing and supporting events, coordinating with teams and handling everyday digital and administrative tasks.",
    skills: [
      "Event Organization",
      "Event Coordination",
      "Marketing",
      "MS Office",
      "Microsoft Excel",
      "Data Entry",
      "Teamwork",
      "Time Management",
    ],
  },
]

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#f5f3ef] px-6 py-28 text-[#171717] lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Label */}
        <div className="mb-16 flex items-center gap-4">
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#d95d39]">
            06 — Skills
          </span>

          <span className="h-px w-16 bg-[#171717]/20"></span>
        </div>

        {/* Heading */}
        <div className="mb-20 grid gap-8 lg:grid-cols-[1fr_1fr]">

          <h2 className="max-w-xl text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            What I can
            <span className="text-[#d95d39]"> bring.</span>
          </h2>

          <p className="max-w-xl self-end text-lg leading-8 text-[#6b6b6b]">
            A combination of technical, creative and people-focused skills
            developed through projects, volunteering and hands-on experience.
          </p>

        </div>

        {/* Skill Groups */}
        <div className="border-t border-[#171717]/15">

          {skillGroups.map((group) => (
            <article
              key={group.number}
              className="grid gap-8 border-b border-[#171717]/15 py-12 lg:grid-cols-[0.15fr_0.3fr_0.55fr]"
            >

              {/* Number */}
              <span className="text-sm font-medium text-[#d95d39]">
                {group.number}
              </span>

              {/* Title */}
              <div>
                <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {group.title}
                </h3>
              </div>

              {/* Content */}
              <div>

                <p className="max-w-xl leading-7 text-[#6b6b6b]">
                  {group.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#171717]/15 px-3 py-1.5 text-sm text-[#4a4a4a]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>

            </article>
          ))}

        </div>

        {/* Learning Statement */}
        <div className="mt-20 border-l-2 border-[#d95d39] pl-6">

          <p className="max-w-3xl text-xl font-medium leading-8 sm:text-2xl">
            I learn quickly, adapt to new environments and am comfortable
            picking up tools and skills that I haven't worked with before.
          </p>

        </div>

      </div>
    </section>
  )
}

export default Skills