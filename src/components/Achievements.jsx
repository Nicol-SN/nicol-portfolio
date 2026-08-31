const achievements = [
  {
    number: "01",
    title: "IEEE IAS EXCOM",
    subtitle: "Editor / Webmaster",
    description:
      "Selected to serve on the Executive Committee of the IEEE IAS Student Branch Chapter of SLIIT, contributing to the chapter's digital presence, web management, social media and communications.",
  },
  {
    number: "02",
    title: "Disrupt Asia 2025",
    subtitle: "IEEE Global Volunteer",
    description:
      "Represented SLIIT IEEE as a volunteer at Disrupt Asia 2025, gaining experience in a wider professional and technology-focused environment.",
  },
  {
    number: "03",
    title: "IEEE Event Volunteering",
    subtitle: "Volunteer · Design · Organizing",
    description:
      "Contributed to multiple IEEE initiatives including Innovelec, IEEE Day, LeadSpring, Path to Internship, Industry 360 and JamborIEEE.",
  },
]

function Achievements() {
  return (
    <section
      id="achievements"
      className="bg-[#171717] px-6 py-28 text-[#f5f3ef] lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Label */}
        <div className="mb-16 flex items-center gap-4">
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#d95d39]">
            05 — Recognition
          </span>

          <span className="h-px w-16 bg-[#f5f3ef]/20"></span>
        </div>

        {/* Heading */}
        <div className="mb-20 grid gap-8 lg:grid-cols-[1fr_1fr]">

          <h2 className="max-w-xl text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            More than
            <span className="text-[#d95d39]"> a title.</span>
          </h2>

          <p className="max-w-xl self-end text-lg leading-8 text-[#f5f3ef]/60">
            Experiences that gave me opportunities to take responsibility,
            work with people and contribute beyond the classroom.
          </p>

        </div>

        {/* Achievements */}
        <div className="border-t border-[#f5f3ef]/15">

          {achievements.map((achievement) => (
            <article
              key={achievement.number}
              className="grid gap-8 border-b border-[#f5f3ef]/15 py-12 lg:grid-cols-[0.15fr_0.35fr_0.5fr] lg:items-start"
            >

              {/* Number */}
              <span className="text-sm font-medium text-[#d95d39]">
                {achievement.number}
              </span>

              {/* Title */}
              <div>
                <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {achievement.title}
                </h3>

                <p className="mt-2 text-sm font-medium uppercase tracking-[0.15em] text-[#f5f3ef]/40">
                  {achievement.subtitle}
                </p>
              </div>

              {/* Description */}
              <p className="max-w-xl leading-7 text-[#f5f3ef]/60">
                {achievement.description}
              </p>

            </article>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Achievements