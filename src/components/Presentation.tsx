"use client";

import { Fragment, useEffect, useRef, useState } from "react";

/** `cards` : les 6 textes des bulles, dans l'ordre de la grille (voir src/data/presentation.ts). */
export default function Presentation({ cards }: { cards: string[][] }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const pathRef = useRef<SVGPathElement>(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [pathLength, setPathLength] = useState(0);

    useEffect(() => {
        if (pathRef.current) {
            setPathLength(pathRef.current.getTotalLength());
        }

        const handleScroll = () => {
            if (!containerRef.current || !pathRef.current) return;
            
            const rect = containerRef.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            // Calcul du pourcentage de scroll visible (de l'apparition en bas à la disparition en haut)
            const totalScroll = rect.height + windowHeight;
            const currentScroll = windowHeight - rect.top;
            
            let progress = currentScroll / totalScroll;
            // On veut que l'animation commence un peu après l'apparition et finisse un peu avant
            progress = (progress - 0.2) / 0.6;
            progress = Math.max(0, Math.min(1, progress));
            
            setScrollProgress(progress);
        };

        window.addEventListener("scroll", handleScroll);
        // Initialisation avec un petit délai pour être sûr que le SVG est rendu
        setTimeout(handleScroll, 100);
        
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div ref={containerRef} className="w-full flex justify-center overflow-hidden py-10">
            <div className="w-full mx-auto px-4 flex">
                
                {/* Colonne de gauche avec l'animation SVG (cachée sur mobile) */}
                <div className="hidden lg:block w-24 relative flex-shrink-0 mr-8">
                    <svg viewBox="0 0 100 1000" className="w-full h-full absolute top-0 left-0" preserveAspectRatio="none">
                        {/* Ligne de fond (claire) */}
                        <path 
                            d="M 50 0 C 90 250, 10 750, 50 1000" 
                            fill="none" 
                            stroke="#CBC3A2" 
                            strokeWidth="4" 
                            vectorEffect="non-scaling-stroke" 
                        />
                        {/* Ligne de progression (foncée) */}
                        <path 
                            ref={pathRef}
                            d="M 50 0 C 90 250, 10 750, 50 1000" 
                            fill="none" 
                            stroke="#7B7947" 
                            strokeWidth="4" 
                            vectorEffect="non-scaling-stroke"
                            strokeDasharray={pathLength}
                            strokeDashoffset={pathLength - (scrollProgress * pathLength)}
                        />
                    </svg>
                </div>

                {/* Grille de cartes (Bulles uniquement) */}
                <div className="flex-1 flex flex-col gap-6 md:gap-8 z-10">
                    
                    {/* Ligne 1 */}
                    <div className="flex flex-col md:flex-row gap-6 items-stretch">
                        {/* Carte 1 */}
                        <div className="w-full md:w-5/12 bg-[#DDD7BE] border-[3px] border-[#7B7947] rounded-[2.5rem] p-6 md:p-8 flex items-center justify-center text-center text-gray-900 font-medium text-lg leading-relaxed shadow-sm transition-transform hover:scale-[1.02]">
                            <CardText lines={cards[0]} />
                        </div>
                        {/* Carte 2 */}
                        <div className="w-full md:w-7/12 bg-white border-[3px] border-[#7B7947] rounded-[2.5rem] p-6 md:p-8 flex items-center justify-center text-center text-gray-900 font-medium text-lg leading-relaxed shadow-sm transition-transform hover:scale-[1.02]">
                            <CardText lines={cards[1]} />
                        </div>
                    </div>

                    {/* Ligne 2 */}
                    <div className="flex flex-col md:flex-row gap-6 items-stretch">
                        {/* Carte 3 */}
                        <div className="w-full md:w-7/12 bg-primary-dark border-[3px] border-[#B5AD88] rounded-[2.5rem] p-6 md:p-8 flex items-center justify-center text-center text-white font-medium text-lg leading-relaxed shadow-sm transition-transform hover:scale-[1.02]">
                            <CardText lines={cards[2]} />
                        </div>
                        {/* Carte 4 */}
                        <div className="w-full md:w-5/12 bg-[#DDD7BE] border-[3px] border-[#7B7947] rounded-[2.5rem] p-6 md:p-8 flex items-center justify-center text-center text-gray-900 font-medium text-lg leading-relaxed shadow-sm transition-transform hover:scale-[1.02]">
                            <CardText lines={cards[3]} />
                        </div>
                    </div>

                    {/* Ligne 3 */}
                    <div className="flex flex-col md:flex-row gap-6 items-stretch">
                        {/* Carte 5 */}
                        <div className="w-full md:w-4/12 bg-white border-[3px] border-[#7B7947] rounded-[3rem] py-8 px-6 flex items-center justify-center text-center text-gray-900 font-medium text-lg leading-relaxed shadow-sm transition-transform hover:scale-[1.02]">
                            <CardText lines={cards[4]} />
                        </div>
                        {/* Carte 6 */}
                        <div className="w-full md:w-8/12 bg-[#DDD7BE] border-[3px] border-[#7B7947] rounded-[2.5rem] p-6 md:p-8 flex items-center justify-center text-center text-gray-900 font-medium text-lg leading-relaxed shadow-sm transition-transform hover:scale-[1.02]">
                            <CardText lines={cards[5]} />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

/** Affiche les lignes d'une bulle séparées par des retours à la ligne. */
function CardText({ lines = [] }: { lines?: string[] }) {
    return (
        <span>
            {lines.map((line, i) => (
                <Fragment key={i}>
                    {i > 0 && <br />}
                    {line}
                </Fragment>
            ))}
        </span>
    );
}
