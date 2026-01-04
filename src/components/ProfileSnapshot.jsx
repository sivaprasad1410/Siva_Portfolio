import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ReEnterMotion } from "./ReEnterMotion";
import { User, Briefcase, Globe, Zap } from "lucide-react";

const ProfileSnapshot = ({ headingControls }) => {
    const containerRef = useRef(null);
    const snapshots = [
        {
            label: "Core Focus",
            value: "Backend Architecture",
            detail: "Learning to design scalable systems",
            icon: <Briefcase size={20} className="text-primary" />
        },
        {
            label: "Current Status",
            value: "Open to Opportunities",
            detail: "Full-time / Collaboration",
            icon: <Globe size={20} className="text-secondary" />
        },
        {
            label: "Velocity",
            value: "Growth Driven",
            detail: "Continuous Learning",
            icon: <Zap size={20} className="text-yellow-400" />
        },
        {
            label: "Identity",
            value: "Backend Systems Enthusiast",
            detail: "Logic & Precision",
            icon: <User size={20} className="text-white" />
        }
    ];

    return (
        <section ref={containerRef} className="py-20 lg:py-40 relative overflow-visible bg-[#030014]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between mb-16 lg:mb-24 gap-8">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="text-center lg:text-left"
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="flex items-center gap-4 mb-6 justify-center lg:justify-start"
                        >
                            <div className="w-10 lg:w-16 h-[1px] bg-primary/40" />
                            <span className="text-primary/60 font-black uppercase tracking-[0.5em] text-[10px] lg:text-xs">Protocol Stats</span>
                        </motion.div>
                        <div className="py-4 overflow-visible">
                            <div className="overflow-hidden mb-2 lg:mb-4">
                                <motion.div
                                    variants={{
                                        hidden: { y: "100%", opacity: 0 },
                                        visible: {
                                            y: 0,
                                            opacity: 1,
                                            transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
                                        }
                                    }}
                                    className="text-xs lg:text-sm font-black uppercase tracking-[0.4em] text-primary/60 px-1"
                                >
                                    EXPLORING
                                </motion.div>
                            </div>
                            <div className="overflow-hidden">
                                <motion.h2
                                    variants={{
                                        hidden: { y: "100%", opacity: 0 },
                                        visible: {
                                            y: 0,
                                            opacity: 1,
                                            transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }
                                        }
                                    }}
                                    className="text-3xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary tracking-tight leading-[1.1] pb-4 px-1"
                                >
                                    Complex Backend Problems
                                </motion.h2>
                            </div>
                        </div>
                    </motion.div>

                    <ReEnterMotion
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        whileHover={{ y: -2, background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.1)", transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
                        whileTap={{ scale: 0.98, brightness: 1.2 }}
                        className="px-5 lg:px-6 py-2.5 lg:py-3 rounded-full border border-white/5 bg-white/5 flex items-center gap-3 cursor-pointer group transition-all"
                        onClick={() => {
                            const el = document.getElementById("contact");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 group-hover:text-white transition-colors">Available for projects</span>
                    </ReEnterMotion>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {snapshots.map((item, i) => (
                        <SnapshotCard key={i} item={item} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const SnapshotCard = ({ item, index }) => {
    const cardRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"]
    });

    // Scroll-based prominence: more opaque and scaled at center of view
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 1, 0.4]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

    return (
        <motion.div
            ref={cardRef}
            style={{ opacity, scale }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{
                y: -10,
                rotateX: 5,
                rotateY: 5,
                transition: { duration: 0.4, ease: "easeOut" }
            }}
            className="group p-8 rounded-[32px] lg:rounded-[40px] bg-white/5 border border-white/5 lg:hover:border-primary/20 transition-colors duration-500 relative overflow-visible preserve-3d"
        >
            {/* Soft Hover Glow */}
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 rounded-[40px] pointer-events-none" />

            <div className="absolute top-0 right-0 p-6 opacity-40 lg:opacity-20 lg:group-hover:opacity-100 transition-opacity">
                {item.icon}
            </div>

            <div className="relative z-10">
                <div className="text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-4">{item.label}</div>
                <div className="text-xl font-bold text-white mb-2 tracking-tight lg:group-hover:text-primary transition-colors">{item.value}</div>
                <div className="text-sm text-zinc-500 font-light">{item.detail}</div>
            </div>
        </motion.div>
    );
};

export default ProfileSnapshot;
