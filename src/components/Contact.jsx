function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#d95d39] px-6 py-28 text-[#171717] lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Label */}
        <div className="mb-20 flex items-center gap-4">
          <span className="text-sm font-medium uppercase tracking-[0.25em]">
            08 — Contact
          </span>

          <span className="h-px w-16 bg-[#171717]/30"></span>
        </div>

        {/* Main Heading */}
        <div className="max-w-5xl">

          <p className="text-lg font-medium uppercase tracking-[0.15em] sm:text-xl">
            Have an opportunity?
          </p>

          <h2 className="mt-6 text-[clamp(4rem,11vw,9rem)] font-bold leading-[0.82] tracking-[-0.07em]">
            Let's make
            <br />
            something
            <br />
            happen.
          </h2>

        </div>

        {/* Contact Links */}
        <div className="mt-20 grid gap-10 border-t border-[#171717]/25 pt-10 md:grid-cols-2">

          {/* Email */}
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#171717]/50">
              Email
            </p>

            <a
              href="mailto:nicolsihilalnimsara@gmail.com"
              className="mt-3 block break-all text-xl font-medium transition-opacity duration-300 hover:opacity-50 sm:text-2xl"
            >
              nicolsihilalnimsara@gmail.com
            </a>
          </div>

          {/* Socials */}
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#171717]/50">
              Find me online
            </p>

            <div className="mt-4 flex flex-wrap gap-6">

              <a
                href="https://www.linkedin.com/in/nicol-sihilal-880513292"
                target="_blank"
                rel="noreferrer"
                className="text-lg font-medium transition-opacity duration-300 hover:opacity-50"
              >
                LinkedIn ↗
              </a>

              <a
                href="https://github.com/Nicol-SN"
                target="_blank"
                rel="noreferrer"
                className="text-lg font-medium transition-opacity duration-300 hover:opacity-50"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.instagram.com/nicol_sihilal/"
                target="_blank"
                rel="noreferrer"
                className="text-lg font-medium transition-opacity duration-300 hover:opacity-50"
              >
                Instagram ↗
              </a>

            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Contact