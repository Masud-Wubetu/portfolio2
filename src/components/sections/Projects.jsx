import React, { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { projects } from '../../data/projects'
import ProjectCard from '../ui/ProjectCard'
import FadeIn from '../animations/FadeIn'

const Projects = () => {
    const targetRef = useRef(null);
    const trackRef = useRef(null);
    const [maxScroll, setMaxScroll] = useState(0);
    const [viewportHeight, setViewportHeight] = useState(0);

    useEffect(() => {
        const calculateScroll = () => {
            if (trackRef.current) {
                const trackWidth = trackRef.current.scrollWidth;
                const viewportWidth = window.innerWidth;
                const max = Math.max(0, trackWidth - viewportWidth);
                setMaxScroll(max);
                setViewportHeight(window.innerHeight);
            }
        };

        calculateScroll();

        const resizeObserver = new ResizeObserver(() => {
            calculateScroll();
        });

        if (trackRef.current) {
            resizeObserver.observe(trackRef.current);
        }

        window.addEventListener('resize', calculateScroll);
        return () => {
            resizeObserver.disconnect();
            window.removeEventListener('resize', calculateScroll);
        };
    }, []);

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end end"]
    });

    const x = useTransform(scrollYProgress, [0, 1], [0, -maxScroll]);

    return (
        <section
            id="projects"
            ref={targetRef}
            style={{ height: maxScroll && viewportHeight ? `${maxScroll + viewportHeight}px` : '300vh' }}
            className="relative bg-transparent"
        >
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
                {/* Background accents */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/3 right-0 w-96 h-96 bg-transparent rounded-full blur-[120px]" />
                    <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-transparent rounded-full blur-[120px]" />
                </div>

                {/* Header Section */}
                <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full mb-12">
                    <FadeIn delay={0}>
                        <div className="text-left">
                            <h3 className="text-sm font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">Selected Works</h3>
                            <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-slate-900 dark:text-white mb-5">
                                My Digital <span className="text-primary">Works.</span>
                            </h2>
                            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-3xl">
                                Architecting performance-first experiences that push the boundaries of the web.
                            </p>
                        </div>
                    </FadeIn>
                </div>

                {/* Horizontal Scrolling Track */}
                <div className="relative z-10 w-full overflow-hidden">
                    <motion.div
                        ref={trackRef}
                        style={{ x }}
                        className="flex gap-10 px-4 lg:pl-16 lg:pr-16 w-max"
                    >
                        {projects.map((project, index) => (
                            <div
                                key={project.id}
                                className="w-[85vw] md:w-[600px] lg:w-[850px] shrink-0"
                            >
                                <ProjectCard project={project} index={index} />
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-slate-500 dark:text-slate-400 text-[10px] font-mono tracking-widest uppercase">
                    <div className="w-[200px] h-[2px] bg-slate-900/15 dark:bg-white/15 relative overflow-hidden rounded-full">
                        <motion.div
                            style={{ scaleX: scrollYProgress }}
                            className="absolute inset-0 bg-slate-900 dark:bg-white origin-left"
                        />
                    </div>
                    <span>Explore Projects</span>
                </div>
            </div>
        </section>
    )
}

export default Projects