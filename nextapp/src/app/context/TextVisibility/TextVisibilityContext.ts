"use client"

import { createContext } from "react"

 type TextVisibilityContextType = {
    isInvisible: boolean;
    setIsInvisible: (isInvisible: boolean) => void;
}

const TextVisibilityContext = createContext<TextVisibilityContextType | null>(null)
export default TextVisibilityContext
