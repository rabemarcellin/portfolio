"use client";

import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";


gsap.registerPlugin(ScrollTrigger);


export const useHorizontalScroll = () => {
    const boxContainerRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const scrollTrigger = ScrollTrigger.create({
            trigger: boxContainerRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            pin: true
        });

        return () => {
            scrollTrigger.kill();
        };
    }, []);
    return { boxContainerRef };
};
export default useHorizontalScroll;