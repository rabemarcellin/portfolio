"use client"

import { useState } from "react";
import TextVisibilityContext from "@/src/app/context/TextVisibility/TextVisibilityContext";

type Props = {
    children: React.ReactNode
}

const TextVisibilityProvider = ({ children }: Props) => {
    const [isInvisible, setIsInvisible] = useState(false)
    return (
        <TextVisibilityContext.Provider  value={{isInvisible, setIsInvisible }}>
            {children}
        </TextVisibilityContext.Provider>
    )
}
export default TextVisibilityProvider