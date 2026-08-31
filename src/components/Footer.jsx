function Footer() {
  return (
    <footer className="bg-[#171717] px-6 py-8 text-[#f5f3ef] lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <p className="text-sm font-medium">
          Nicol Sihilal Nimsara Pathiranage
        </p>

        <p className="text-sm text-[#f5f3ef]/40">
          © {new Date().getFullYear()} Nicol. All rights reserved.
        </p>

        <a
          href="#home"
          className="text-sm font-medium transition-colors duration-300 hover:text-[#d95d39]"
        >
          Back to top ↑
        </a>

      </div>
    </footer>
  )
}

export default Footer