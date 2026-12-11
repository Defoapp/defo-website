import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import logo from "./image/Logo.png";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../../context/ThemeContext";

export const navLinks = [
  { id: "1", title: "Home", path: "/" },
  { id: "2", title: "Our Story", path: "/OurStory" },
  { id: "3", title: "About", path: "/about" },
  { id: "4", title: "Our Team", path: "/OurTeams" },
  { id: "5", title: "Careers", path: "/careers" },
];

const dropdownVariants = {
  hidden: {
    opacity: 0,
    scale: 0.92,
    y: -12,
    transition: { duration: 0.16, ease: "easeIn" },
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 380,
      damping: 26,
      staggerChildren: 0.03,
      delayChildren: 0.03,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.94,
    y: -10,
    transition: { duration: 0.14, ease: "easeInOut" },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: -6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 420, damping: 28 },
  },
  exit: { opacity: 0, y: -4, transition: { duration: 0.1 } },
};

const Navbar = () => {
  const { isDark } = useTheme();
  const { pathname } = useLocation();
  const [toggle, setToggle] = useState(false);

  // Close mobile drawer automatically on route change or Escape key
  useEffect(() => {
    setToggle(false);
  }, [pathname]);

  useEffect(() => {
    if (!toggle) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setToggle(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggle]);

  const isActiveRoute = (path) => {
    if (path === "/") return pathname === "/";
    return pathname.toLowerCase() === path.toLowerCase();
  };

  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setToggle(false);
  };

  return (
    <nav
      className={`sticky top-0 w-full flex h-16 px-3 sm:px-5 lg:px-8 justify-between items-center z-50 transition-colors duration-300 ${
        isDark
          ? "bg-black/95 backdrop-blur-md text-white border-b border-white/10"
          : "bg-white/95 backdrop-blur-md text-slate-800 border-b border-slate-200/90 shadow-sm"
      }`}
    >
      {/* Logo */}
      <Link to="/" onClick={handleLinkClick} className="flex items-center relative z-50 shrink-0">
        <img className="w-auto h-7" src={logo} alt="Defo logo" />
      </Link>

      {/* Desktop Navigation */}
      <ul className="list-none sm:flex hidden justify-center items-center flex-1 gap-x-1 md:gap-x-2 lg:gap-x-4">
        {navLinks.map((nav) => {
          const active = isActiveRoute(nav.path);
          return (
            <li key={nav.id} className="list-none">
              <Link
                to={nav.path}
                onClick={handleLinkClick}
                className={`font-poppins no-underline cursor-pointer text-xs md:text-sm lg:text-[15px] py-1.5 px-2.5 md:px-3.5 rounded-lg whitespace-nowrap transition-colors duration-200 block ${
                  active
                    ? isDark
                      ? "font-semibold bg-white/15 text-[#00f298]"
                      : "font-semibold bg-emerald-50 text-emerald-700"
                    : isDark
                    ? "font-normal text-white hover:bg-white hover:text-black"
                    : "font-normal text-slate-700 hover:bg-slate-100 hover:text-black"
                }`}
              >
                {nav.title}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Desktop Actions */}
      <div className="hidden sm:flex items-center gap-2 md:gap-3 shrink-0">
        <ThemeToggle />
        <a href="https://creator.yesdefo.com/" target="_blank" rel="noreferrer" className="shrink-0">
          <div className="px-3 md:px-4 py-1.5 text-xs md:text-sm lg:text-base rounded-xl no-underline bg-emerald-700 hover:bg-emerald-600 font-semibold text-white shadow-lg transition-all duration-200 cursor-pointer whitespace-nowrap">
            <span>Join Creator</span>
          </div>
        </a>
      </div>

      {/* Mobile Navigation */}
      <div className="sm:hidden flex flex-1 justify-end items-center">
        <button
          type="button"
          aria-label={toggle ? "Close menu" : "Open menu"}
          aria-expanded={toggle}
          onClick={() => setToggle((prev) => !prev)}
          className={`relative z-50 w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 cursor-pointer focus:outline-none ${
            toggle
              ? isDark
                ? "bg-white/20 text-white ring-2 ring-white/30 shadow-lg"
                : "bg-slate-200 text-slate-950 ring-2 ring-slate-300 shadow-sm"
              : isDark
              ? "text-white hover:bg-white/10 active:bg-white/20"
              : "text-slate-900 hover:bg-slate-100 active:bg-slate-200"
          }`}
        >
          {toggle ? (
            <svg
              className="w-6 h-6 stroke-current"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              className="w-6 h-6 stroke-current"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        <AnimatePresence>
          {toggle && (
            <>
              <motion.div
                key="mobile-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="fixed top-16 inset-x-0 bottom-0 z-40 bg-black/40 sm:hidden"
                onClick={() => setToggle(false)}
              />

              <motion.div
                key="mobile-dropdown"
                variants={dropdownVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                style={{ transformOrigin: "top right" }}
                className={`fixed z-50 p-6 top-[72px] right-3 w-[calc(100vw-1.5rem)] max-w-xs rounded-2xl sidebar shadow-2xl flex flex-col ${
                  isDark
                    ? "bg-slate-950 text-white border border-white/10 shadow-black/80"
                    : "bg-white text-slate-900 border border-slate-200/90 shadow-slate-300/60"
                }`}
              >
                <motion.ul className="list-none text-center flex flex-1 flex-col">
                  {navLinks.map((nav, index) => {
                    const active = isActiveRoute(nav.path);
                    return (
                      <motion.li
                        key={nav.id}
                        variants={itemVariants}
                        className={`font-poppins list-none text-center no-underline mx-4 cursor-pointer text-[16px] ${
                          active
                            ? "font-bold text-[#00f298]"
                            : isDark
                            ? "font-medium text-white hover:text-cyan-400"
                            : "font-medium text-slate-800 hover:text-emerald-600"
                        } ${index === navLinks.length - 1 ? "mb-0" : "mb-4"}`}
                      >
                        <Link to={nav.path} onClick={handleLinkClick} className="block py-0.5">
                          {nav.title}
                        </Link>
                      </motion.li>
                    );
                  })}

                  <motion.li variants={itemVariants} className="list-none">
                    <ThemeToggle isMobile={true} />
                  </motion.li>

                  <motion.li variants={itemVariants} className="list-none">
                    <a href="https://creator.yesdefo.com/" target="_blank" rel="noreferrer">
                      <div
                        onClick={() => setToggle(false)}
                        className="font-poppins text-center font-semibold cursor-pointer text-[16px] text-white bg-emerald-700 hover:bg-emerald-600 p-2.5 rounded-xl mt-2 transition-transform active:scale-95 shadow-md shadow-emerald-700/30"
                      >
                        Join Creator
                      </div>
                    </a>
                  </motion.li>
                </motion.ul>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
