import { useEffect, useState } from "react"
import logo from "../icons/logo.svg"
import burgerMenu from '../icons/burger-menu.svg';
import sunny from '../icons/sunny.svg';
import { Moon } from "lucide-react";

export const Header = () => {
  const [isDarkTheme, setIsDarkTheme] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (isDarkTheme) {
      root.classList.add("dark-theme")
    } else {
      root.classList.remove("dark-theme")
    }
  }, [isDarkTheme])

  const handleToggleTheme = () => {
    setIsDarkTheme((prev) => !prev)
  }

  return (
    <header
      className="mt-4 rounded-[64px] header-shadow"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <div className="flex items-center px-4 py-1 md:px-6 md:py-2 lg:px-10 lg:py-3">
        <div className="w-10 h-10 md:w-12 md:h-12 cursor-pointer hover:opacity-80 transition-opacity duration-300 ease-in-out">
          <img className="w-full h-full" src={logo} alt="Logo" />
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            className="theme-switch"
            onClick={handleToggleTheme}
          >
            <div
              className={
                "theme-switch-knob" +
                (isDarkTheme ? " theme-switch-knob--active" : "")
              }
            >
              {isDarkTheme ? (
                <Moon className="block w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 text-[#00FFFF]" />
              ) : (
                <img
                  className="block w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5"
                  src={sunny}
                  alt="LightTheme"
                />
              )}
            </div>
          </button>

          <button className="btn-glass cursor-pointer px-3 py-1.5 md:px-4 md:py-1.5 lg:px-5 lg:py-2">
            <span className="text-white text-[12px] md:text-base lg:text-lg font-medium">
              Sign in
            </span>
          </button>

          <button className="btn-glass cursor-pointer flex items-center justify-center w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10">
            <img className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" src={burgerMenu} alt="Menu" />
          </button>
        </div>
      </div>
    </header>
  )
}