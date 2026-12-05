"use client"

import { useEffect, useState, useContext, useRef } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { FiMoon, FiSun } from "react-icons/fi";
import { GrClose } from "react-icons/gr";
// import TextVisibilityContext from "@/store/contexts/TextVisibiltyContext";
import AppContext from "@/src/app/context/App/AppContext";
import HeadLinePrompt from "@/src/ui/components/custom/commandLine/HeadlineCommand";
// import { DarkModeSwitch } from 'react-toggle-dark-mode';
//import SwitchLanguageDropdown from "@/components/SwitchLanguageDropdown";


const links = [
  { href: "#profil", label: "Profil" },
  { href: "#preuves", label: "Projets" },
  { href: "#maintenant", label: "Maintenant" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

const ThemeButton = ({
  isDarkMode,
  onClick,
}: {
  isDarkMode: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={isDarkMode ? "Activer le thème clair" : "Activer le thème sombre"}
    className="cursor-pointer flex size-9 items-center justify-center rounded-full text-foreground hover:bg-muted"
  >
    {isDarkMode ? <FiSun aria-hidden /> : <FiMoon aria-hidden />}
  </button>
);

const styles = {
  container: "px-4 md:px-0 sticky top-0 z-50 border-b border-surface-border bg-surface/95 backdrop-blur",
  header: "flex items-center justify-between py-3",
  nav: "flex gap-6 text-sm items-center text-muted-foreground",
  navLink: "hover:text-foreground",
};

export default function LandingPageNavbar() {
  const navbarRef = useRef<HTMLDivElement>(null)
  const [isTogglerActive, setTogglerStatus] = useState(false);
  // const textVisibilityContext = useContext(TextVisibilityContext)
  const {
    setNavbarHeight,
    isDarkMode,
    toggleDarkMode,
  } = useContext(AppContext)


  useEffect(() => {
    if(navbarRef.current) {
      setNavbarHeight(
        navbarRef.current.offsetHeight
      )
    }
    return () => {
      setTogglerStatus(false);
    };
  }, []);


  return (
    <div ref={navbarRef} className={`${styles.container} relative`}>
      <div className="max-w-4xl mx-auto px-2">
        <header className={styles.header}>
          <a href="#profil" className="flex min-w-0 items-center gap-3 font-mono text-sm">
            <span className="flex shrink-0 gap-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-chrome-close" />
              <span className="size-2.5 rounded-full bg-chrome-minimize" />
              <span className="size-2.5 rounded-full bg-chrome-zoom" />
            </span>
            <span className="truncate">
              <HeadLinePrompt command="" />
            </span>
          </a>
          <button
            type="button"
            aria-label="Ouvrir le menu"
            className="block md:hidden"
            onClick={() => setTogglerStatus(!isTogglerActive)}
          >
          <AiOutlineMenu />
          </button>
          <div className="hidden md:block">
            <nav 
              className={styles.nav}
              // style={{
              //   // filter: textVisibilityContext?.isInvisible ? 'invert(100%)': 'invert(0)'
              // }}
            >
              {links.map((link) => (
                <a key={link.href} href={link.href} className={styles.navLink}>
                  {link.label}
                </a>
              ))}
              <ThemeButton isDarkMode={isDarkMode} onClick={toggleDarkMode} />
              {/* <SwitchLanguageDropdown center axe="top" /> */}
              {/* <DarkModeSwitch
                moonColor={'var(--foreground)'}
                sunColor={'var(--background)'}
                className='text-base'
                style={{filter: 'invert(0) !important'}}
                checked={isDarkMode}
                onChange={toggleDarkMode}
              /> */}
            </nav>
          </div>
        </header>
        
        <div
          className={`${isTogglerActive ? "border-b rounded-0" : "hidden"} 
            transition-all duration-500 origin-bottom md:hidden absolute inset-0 h-dvh w-full
            overflow-hidden backdrop-blur-lg bg-overlay`}
        >
           <nav 
              className="flex h-full w-[min(75vw,20rem)] flex-col rounded-r-3xl border border-border bg-card p-4 text-card-foreground shadow-lg"
            >
              <div className="flex-none flex items-center justify-between w-full">
                <div onClick={() => setTogglerStatus(false)}>
                  <GrClose />
                </div>
                <ThemeButton isDarkMode={isDarkMode} onClick={toggleDarkMode} />
              </div>
              <div className="flex-1">
                <div className="flex h-full flex-col justify-between">
                  <div className="flex flex-col my-8 gap-4">
                  {links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className={styles.navLink}
                      onClick={() => setTogglerStatus(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                  </div>
                  {/* <div>
                    <SwitchLanguageDropdown center axe="top" />
                  </div> */}
                </div>
                
              </div>
              
              
            </nav>
        </div>
      </div>
    </div>
  );
}
