"use client";

import { useEffect, useRef, useState } from "react";

const useHorizontalScroll = (listLength: number) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [activeXScroll, setActiveXScroll] = useState(false);
    const scrollXRef = useRef<HTMLDivElement>(null);
    const isThrottled = useRef(false);
    
    // Pour le support mobile
    const touchStartY = useRef<number | null>(null);

    /**
     * Gère le changement de slide et la libération du scroll global
     */
    const handleNavigation = (direction: 'next' | 'prev') => {
        if (isThrottled.current) return;

        const isLastSlide = currentIndex === listLength - 1;
        const isFirstSlide = currentIndex === 0;

        // Sortie de la section vers le BAS
        if (direction === 'next' && isLastSlide) {
            setActiveXScroll(false);
            document.body.style.overflow = "auto";
            return;
        }

        // Sortie de la section vers le HAUT
        if (direction === 'prev' && isFirstSlide) {
            setActiveXScroll(false);
            document.body.style.overflow = "auto";
            return;
        }

        // Calcul du nouvel index
        let nextIndex = currentIndex;
        if (direction === 'next') {
            nextIndex = Math.min(currentIndex + 1, listLength - 1);
        } else {
            nextIndex = Math.max(currentIndex - 1, 0);
        }

        if (nextIndex !== currentIndex) {
            isThrottled.current = true;
            setCurrentIndex(nextIndex);

            // Animation de défilement
            const cardElement = scrollXRef.current?.children[nextIndex] as HTMLElement;
            cardElement?.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
                inline: "center"
            });

            // Anti-rebond (throttle)
            setTimeout(() => {
                isThrottled.current = false;
            }, 600);
        }
    };

    useEffect(() => {
        // --- ÉVÉNEMENTS SOURIS (WHEEL) ---
        const onWheel = (e: WheelEvent) => {
            if (!activeXScroll) return;
            e.preventDefault(); // Bloque le scroll vertical de la page
            handleNavigation(e.deltaY > 0 ? 'next' : 'prev');
        };

        // --- ÉVÉNEMENTS TACTILES (MOBILE) ---
        const onTouchStart = (e: TouchEvent) => {
            touchStartY.current = e.touches[0].clientY;
        };

        const onTouchMove = (e: TouchEvent) => {
            if (!activeXScroll) return;
            // Empêche le scroll natif de la page quand on est bloqué sur la section
            if (e.cancelable) e.preventDefault();
        };

        const onTouchEnd = (e: TouchEvent) => {
            if (!activeXScroll || touchStartY.current === null) return;

            const touchEndY = e.changedTouches[0].clientY;
            const diffY = touchStartY.current - touchEndY;

            // Seuil de 50px pour déclencher le changement
            if (Math.abs(diffY) > 50) {
                handleNavigation(diffY > 0 ? 'next' : 'prev');
            }
            touchStartY.current = null;
        };

        // Ajout des listeners
        window.addEventListener("wheel", onWheel, { passive: false });
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: false });
        window.addEventListener("touchend", onTouchEnd, { passive: true });

        return () => {
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("touchstart", onTouchStart);
            window.removeEventListener("touchmove", onTouchMove);
            window.removeEventListener("touchend", onTouchEnd);
        };
    }, [activeXScroll, currentIndex]);

    // Observer pour activer le mode "Horizontal Lock" quand la section est visible
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setActiveXScroll(true);
                    document.body.style.overflow = "hidden";
                }
            },
            { threshold: 0.7 } // S'active quand 70% de la section est visible
        );

        if (scrollXRef.current) observer.observe(scrollXRef.current);
        return () => observer.disconnect();
    }, []);

    return {
        scrollXRef,
    }
}

export default useHorizontalScroll