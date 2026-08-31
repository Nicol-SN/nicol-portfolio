const projects = [
  {
    number: "01",
    title: "Eurotec Vehicle Parts",
    type: "Freelance / Client Project",
description:
  "A freelance team project developed with friends for a vehicle parts company. We designed and developed a responsive website featuring product and service sections, supported brands, sourcing information, order tracking and customer-focused content.",    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Design",
    ],
    image: "/src/assets/eurotec-main.jpeg",
    github: "https://github.com/it23736900/spareparts",
  },
  {
    number: "02",
    title: "CradleBot",
    type: "IoT / Academic Project",
description:
  "An IoT-based smart baby cradle developed as a team project using an ESP32, sensors and Blynk IoT. The system combines sound and moisture detection with automated cradle movement and remote monitoring.",    technologies: [
      "ESP32",
      "Arduino",
      "Blynk IoT",
      "Sensors",
      "IoT",
    ],
    image: "/src/assets/cradlebot-main.jpeg",
  },
  {
    number: "03",
    title: "Furniture Company Website",
    type: "University Project",
    description:
      "A web application developed as part of a university software project for a furniture company, applying software engineering and web development concepts to a real-world business scenario.",
    technologies: [
      "Java",
      "Spring Boot",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
]

function Projects() {
  return (
    <section
      id="work"
      className="bg-[#f5f3ef] px-6 py-28 text-[#171717] lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Label */}
        <div className="mb-16 flex items-center gap-4">
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#d95d39]">
            03 — Selected Work
          </span>

          <span className="h-px w-16 bg-[#171717]/20"></span>
        </div>

        {/* Heading */}
        <div className="mb-20 max-w-4xl">
          <h2 className="text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            Things I've
            <span className="text-[#d95d39]"> built.</span>
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#6b6b6b] sm:text-xl">
            A selection of projects I've worked on through freelance work,
            academic projects and hands-on experimentation.
          </p>
        </div>

        {/* Projects */}
        <div className="space-y-24">

          {projects.map((project, index) => (
            <article key={project.number}>

              {/* Project Number + Type */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

                <span className="text-sm font-medium text-[#d95d39]">
                  {project.number}
                </span>

                <span className="text-sm uppercase tracking-[0.15em] text-[#6b6b6b]">
                  {project.type}
                </span>

              </div>

              {/* Image */}
              {project.image ? (
  <div className="grid gap-4 lg:grid-cols-[1fr_0.28fr]">

    {/* Main Project Image */}
    <div className="group overflow-hidden bg-[#171717]">
      <img
        src={project.image}
        alt={`${project.title} main project view`}
        className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
      />
    </div>

    {/* Secondary / Mobile View */}
    {project.number === "01" && (
      <div className="group flex items-center justify-center overflow-hidden bg-[#171717]">
        <img
          src="/src/assets/eurotec-mobile.jpeg"
          alt="Eurotec mobile website"
          className="h-full max-h-[700px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </div>
    )}

  </div>
) : (
                <div className="flex min-h-[280px] items-center justify-center border border-[#171717]/15 bg-[#ebe9e4] sm:min-h-[400px]">
                  <div className="text-center">
                    <p className="text-sm uppercase tracking-[0.2em] text-[#171717]/30">
                      Project Archive
                    </p>

                    <p className="mt-3 text-2xl font-bold text-[#171717]/20">
                      {project.title}
                    </p>
                  </div>
                </div>
              )}

              {/* Project Information */}
              <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr]">

                <div>
                  <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    {project.title}
                  </h3>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-[#171717]/15 px-3 py-2 text-sm text-[#6b6b6b]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div>

                  <p className="leading-7 text-[#6b6b6b]">
                    {project.description}
                  </p>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium transition-colors duration-300 hover:text-[#d95d39]"
                    >
                      View GitHub
                      <span>↗</span>
                    </a>
                  )}

                </div>

              </div>

              {/* Divider */}
              {index !== projects.length - 1 && (
                <div className="mt-24 h-px bg-[#171717]/15"></div>
              )}

            </article>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Projects