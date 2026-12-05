"use client"

import { createContext } from "react";

 type NavbarHeightSetter = (navbarHeight: number) => void;
 type DarkModeToggler = () => void;
 type AppContextType = {
    navbarHeight: number;
    isDarkMode: boolean;
    setNavbarHeight: NavbarHeightSetter;
    toggleDarkMode: DarkModeToggler;
};


const AppContext = createContext<AppContextType>({
    navbarHeight: 0,
    isDarkMode: true,
    setNavbarHeight: () => {},
    toggleDarkMode: () => {},
});
export default AppContext;