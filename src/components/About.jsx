function About() {
  return (
    <section
      id="about"
      className="bg-[#171717] px-6 py-28 text-[#f5f3ef] lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Label */}
        <div className="mb-16 flex items-center gap-4">
          <span className="text-sm font-medium uppercase tracking-[0.25em] text-[#d95d39]">
            01 — About
          </span>

          <span className="h-px w-16 bg-[#f5f3ef]/20"></span>
        </div>

        {/* Main Content */}
        <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">

          {/* Heading */}
          <div>
            <h2 className="max-w-md text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              A little bit
              <span className="text-[#d95d39]"> about me.</span>
            </h2>
          </div>

          {/* Description */}
          <div className="max-w-3xl">

            <p className="text-2xl font-medium leading-relaxed tracking-tight sm:text-3xl">
              I'm someone who enjoys learning how things work,
              figuring out how to make them better, and working
              with people to make things happen.
            </p>

            <p className="mt-8 text-base leading-8 text-[#f5f3ef]/65 sm:text-lg">
              My experience sits at the intersection of technology,
              creativity and people. I've worked on websites and
              technical projects, created digital content, managed
              social media, and helped organize events through IEEE.
            </p>

            <p className="mt-6 text-base leading-8 text-[#f5f3ef]/65 sm:text-lg">
              I may not have all the answers when I start something,
              but I'm comfortable learning what I need to know and
              figuring things out along the way. That's something I
              value in both my work and the projects I take on.
            </p>

            {/* Small Info Grid */}
            <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#f5f3ef]/15 pt-8 sm:grid-cols-3">

              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#f5f3ef]/40">
                  Based in
                </p>

                <p className="mt-2 font-medium">
                  Sri Lanka
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#f5f3ef]/40">
                  Experience
                </p>

                <p className="mt-2 font-medium">
                  Technology & Events
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#f5f3ef]/40">
                  Status
                </p>

                <p className="mt-2 flex items-center gap-2 font-medium">
                  <span className="h-2 w-2 rounded-full bg-[#d95d39]"></span>
                  Open to work
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default About