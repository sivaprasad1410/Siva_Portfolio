import React from "react";
import { motion } from "framer-motion";
import { ReEnterMotion } from "./ReEnterMotion";
import { Cpu, Zap, Database, Shield, Box, Code, Layers, Server } from "lucide-react";
import sivaPhoto from "../assets/siva-photo.png";

const Hero = ({ headingControls }) => {
    const icons = [
        { icon: <Cpu size={24} />, label: "Java", color: "text-orange-500" },
        { icon: <Layers size={24} />, label: "Spring Boot", color: "text-green-500" },
        { icon: <Database size={24} />, label: "PostgreSQL", color: "text-blue-400" },
        { icon: <Server size={24} />, label: "Docker", color: "text-cyan-400" },
        { icon: <Shield size={24} />, label: "Security", color: "text-purple-400" },
    ];

    return (
        <section className="relative min-h-screen flex flex-col lg:flex-row items-center justify-center overflow-visible pt-44 lg:pt-32 px-6">
            {/* Dynamic Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-[300px] lg:w-[600px] h-[300px] lg:h-[600px] bg-primary/10 lg:bg-primary/20 rounded-full blur-[80px] lg:blur-[140px] animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-[300px] lg:w-[600px] h-[300px] lg:h-[600px] bg-secondary/10 lg:bg-secondary/15 rounded-full blur-[80px] lg:blur-[140px] animate-pulse delay-1000" />

                {/* Animated Particles - Restricted on mobile */}
                <div className="hidden lg:block">
                    {[...Array(30)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-white/20 rounded-full"
                            initial={{
                                x: Math.random() * window.innerWidth,
                                y: Math.random() * window.innerHeight,
                                opacity: Math.random()
                            }}
                            animate={{
                                y: [null, Math.random() * -100],
                                opacity: [0, 0.5, 0],
                            }}
                            transition={{
                                duration: 5 + Math.random() * 5,
                                repeat: Infinity,
                                ease: "linear"
                            }}
                        />
                    ))}
                </div>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center z-10 w-full">
                {/* Left Content */}
                <div className="order-2 lg:order-1 select-none">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                        className="flex items-center gap-3 mb-6 lg:mb-10 justify-center lg:justify-start"
                    >
                        <div className="w-10 lg:w-16 h-[1px] bg-primary/40" />
                        <span className="text-primary/60 text-[10px] lg:text-xs font-black uppercase tracking-[0.5em]">Professional Protocol</span>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="mb-8 lg:mb-12 text-center lg:text-left overflow-hidden pb-4"
                    >
                        {["JUNIOR BACKEND", "JAVA DEVELOPER"].map((line, i) => (
                            <div key={i} className="overflow-hidden mb-1 lg:mb-3">
                                <motion.h1
                                    variants={{
                                        hidden: { y: "100%", opacity: 0 },
                                        visible: {
                                            y: 0,
                                            opacity: 1,
                                            transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 + (i * 0.15) }
                                        }
                                    }}
                                    className={`text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[1.1] tracking-tight ${i === 1 ? "text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary pb-1" : "text-white"
                                        }`}
                                >
                                    {line.split(" ").map((word, j) => (
                                        <span key={j} className="inline-block mr-2 lg:mr-4 px-1">{word}</span>
                                    ))}
                                </motion.h1>
                            </div>
                        ))}
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 1.2 }}
                        className="text-base lg:text-xl text-zinc-500 max-w-xl mb-10 lg:mb-16 leading-relaxed font-light text-center lg:text-left"
                    >
                        Building reliable backend systems with <span className="text-white/80">Java</span> and <span className="text-white/80">Spring Boot</span>. Junior by role, disciplined by mindset.
                    </motion.p>

                    <div className="flex flex-wrap gap-4 lg:gap-6 justify-center lg:justify-start">
                        <motion.a
                            href="#contact"
                            whileHover={{ y: -2, background: "#8000ff", transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
                            whileTap={{ scale: 0.97, brightness: 1.1 }}
                            className="px-6 lg:px-10 py-3.5 lg:py-4 bg-primary text-white text-[10px] lg:text-xs font-black uppercase tracking-[0.2em] rounded-xl lg:rounded-2xl shadow-[0_20px_40px_-15px_rgba(112,0,255,0.4)] transition-all"
                        >
                            Start Project
                        </motion.a>
                        <motion.a
                            href="/siva_resume.pdf"
                            target="_blank"
                            whileHover={{ y: -2, borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.08)", transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
                            whileTap={{ scale: 0.97, brightness: 1.1 }}
                            className="px-6 lg:px-10 py-3.5 lg:py-4 border border-white/5 bg-white/5 text-white text-[10px] lg:text-xs font-black uppercase tracking-[0.2em] rounded-xl lg:rounded-2xl backdrop-blur-xl transition-all"
                        >
                            View CV
                        </motion.a>
                    </div>

                    {/* Micro Stats */}
                    <div className="grid grid-cols-3 gap-4 lg:gap-8 mt-12 lg:mt-16 border-t border-white/5 pt-8 lg:pt-12 mb-12 lg:mb-0">
                        <div className="text-center lg:text-left">
                            <div className="text-2xl lg:text-3xl font-black text-white tracking-tight">0+</div>
                            <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">Exp Years</div>
                        </div>
                        <div className="text-center lg:text-left">
                            <div className="text-2xl lg:text-3xl font-black text-white tracking-tight">MCA</div>
                            <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">Pursuing</div>
                        </div>
                        <div className="text-center lg:text-left">
                            <div className="text-2xl lg:text-3xl font-black text-white tracking-tight">100%</div>
                            <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">Reliability</div>
                        </div>
                    </div>
                </div>

                {/* Right Content - Photo and Rotating Icons */}
                <div className="relative flex items-center justify-center order-1 lg:order-2 py-8 lg:py-0">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.6 }}
                        className="relative"
                    >
                        {/* Rotating Orbits - Simplified for Mobile */}
                        <div className="absolute inset-0 flex items-center justify-center scale-[0.6] sm:scale-75 lg:scale-100">
                            {[...Array(5)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute pointer-events-none w-[320px] h-[320px] lg:w-[500px] lg:h-[500px]"
                                    initial={{ x: "-50%", y: "-50%", left: "50%", top: "50%" }}
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 40, repeat: Infinity, ease: "linear", delay: -i * (40 / 5) }}
                                >
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2">
                                        <motion.div
                                            animate={{ rotate: -360 }}
                                            transition={{ duration: 40, repeat: Infinity, ease: "linear", delay: -i * (40 / 5) }}
                                            className="p-4 lg:p-5 glass-morphism rounded-2xl lg:rounded-3xl shadow-2xl border border-white/10"
                                        >
                                            <div className={`${icons[i].color}`}>
                                                {React.cloneElement(icons[i].icon, { size: window.innerWidth < 768 ? 20 : 24 })}
                                            </div>
                                        </motion.div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Profile Photo */}
                        <motion.div
                            whileHover={{ rotateY: 10, rotateX: -5 }}
                            className="relative z-20 w-56 h-[320px] sm:w-72 sm:h-[400px] lg:w-96 lg:h-[540px] rounded-[32px] lg:rounded-[50px] overflow-hidden group shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border-2 lg:border-4 border-white/5"
                        >
                            <img
                                src={sivaPhoto}
                                alt="Developer Siva"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent pointer-events-none" />
                        </motion.div>

                        {/* Background Glow */}
                        <div className="absolute -inset-10 bg-primary/20 blur-[80px] lg:blur-[100px] rounded-full z-0 opacity-30 lg:opacity-50" />
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator - Desktop Only */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 1 }}
                className="hidden lg:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-4"
            >
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20">Explore Architecture</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-[2px] h-12 bg-gradient-to-b from-primary to-transparent"
                />
            </motion.div>
        </section>
    );
};

export default Hero;
