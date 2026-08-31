import { motion } from "motion/react"
import profileImage from "../assets/profile.png"

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#f5f3ef] px-6 py-10 lg:px-10"
    >
      <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col justify-center">

        {/* Main Hero */}
        <div className="grid items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Text */}
          <div>

            {/* Portfolio Label */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
              }}
              className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-[#d95d39]"
            >
              Portfolio
            </motion.p>

            {/* Main Name */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.1,
                ease: "easeOut",
              }}
              className="text-[clamp(5rem,14vw,11rem)] font-bold leading-[0.78] tracking-[-0.08em]"
            >
              NICOL
            </motion.h1>

            <div className="mt-8 max-w-2xl">

              {/* Full Name */}
              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.25,
                  ease: "easeOut",
                }}
                className="text-2xl font-medium leading-tight tracking-tight sm:text-3xl"
              >
                Sihilal Nimsara
                <br />
                Pathiranage
              </motion.p>

              {/* Introduction */}
              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.4,
                  ease: "easeOut",
                }}
                className="mt-6 max-w-xl text-lg leading-8 text-[#6b6b6b] sm:text-xl"
              >
                Creative and adaptable individual with hands-on experience in
                web development, design, social media, event organization and
                digital content.
              </motion.p>

            </div>

            {/* Availability */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.55,
                ease: "easeOut",
              }}
              className="mt-8 text-sm font-medium uppercase tracking-[0.2em] text-[#6b6b6b]"
            >
              Currently open to opportunities
            </motion.p>

          </div>

          {/* Photo */}
          <div className="flex flex-col items-center justify-center lg:items-end">

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                delay: 0.2,
                ease: "easeOut",
              }}
              className="relative h-64 w-64 overflow-hidden rounded-full border border-[#171717]/15 sm:h-80 sm:w-80 lg:h-[420px] lg:w-[420px]"
            >

              <img
                src={profileImage}
                alt="Nicol Sihilal Nimsara Pathiranage"
                className="h-full w-full object-cover object-top"
              />

            </motion.div>

          </div>

        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: 1,
          }}
          className="mt-20 flex items-center gap-4 text-sm text-[#6b6b6b]"
        >

          <span className="h-px w-12 bg-[#171717]/20"></span>

          <span>Scroll to explore</span>

          <span className="animate-bounce">↓</span>

        </motion.div>

      </div>
    </section>
  )
}

export default Hero