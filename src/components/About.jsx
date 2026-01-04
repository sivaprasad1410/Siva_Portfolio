import React from "react";
import { motion } from "framer-motion";
import { ReEnterMotion } from "./ReEnterMotion";
import { GraduationCap, BookOpen, Award, Target } from "lucide-react";

const About = ({ headingControls }) => {
    return (
        <section className="py-20 lg:py-40 relative bg-[#030014] overflow-visible">
            {/* Background Text - Hidden on mobile for performance */}
            <div className="hidden lg:block absolute top-20 left-0 w-full overflow-hidden pointer-events-none opacity-[0.02] select-none">
                <h2 className="text-[20vw] font-black whitespace-nowrap leading-none">ARCHITECTING SYSTEMS ARCHITECTING SYSTEMS</h2>
            </div>

            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                    <div className="lg:col-span-12 mb-16 lg:mb-24">
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="flex items-center gap-4 mb-6 lg:mb-8"
                        >
                            <div className="w-10 lg:w-16 h-[1px] bg-primary/40" />
                            <span className="text-primary/60 font-black uppercase tracking-[0.5em] text-[10px] lg:text-xs">Origin Story</span>
                        </motion.div>
                        <motion.h2
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white tracking-tight leading-[1.1] mb-2 pb-4 overflow-hidden"
                        >
                            {["LEARNING TO BUILD LOGIC", "THE RIGHT WAY"].map((line, i) => (
                                <motion.span
                                    key={i}
                                    variants={{
                                        hidden: { y: "100%", opacity: 0 },
                                        visible: {
                                            y: 0,
                                            opacity: 1,
                                            transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 + (i * 0.2) }
                                        }
                                    }}
                                    className={`inline-block mr-4 py-1 px-1 ${i === 1 ? "text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary pb-2" : ""}`}
                                >
                                    {line}
                                </motion.span>
                            ))}
                        </motion.h2>
                    </div>

                    {/* Left Side - Education Journey */}
                    <div className="lg:col-span-5 relative">
                        {/* Connecting Line - Delayed Draw */}
                        <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: "100%" }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
                            className="hidden lg:block absolute left-[3.5rem] top-12 w-[1px] bg-gradient-to-b from-primary via-secondary to-transparent"
                        />

                        <div className="space-y-12 lg:space-y-20 relative z-10">
                            <ReEnterMotion
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                className="group relative"
                            >
                                <div className="hidden lg:block absolute -inset-6 bg-primary/5 rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                <div className="relative flex flex-col sm:flex-row gap-8">
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        className="w-16 h-16 shrink-0 p-4 bg-primary/10 rounded-2xl text-primary flex items-center justify-center border border-primary/20 shadow-[0_0_20px_rgba(112,0,255,0.1)]"
                                    >
                                        <BookOpen size={32} />
                                    </motion.div>
                                    <div>
                                        <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-2 px-2 py-0.5 rounded-md bg-primary/5 w-fit">Current Pursuit</div>
                                        <h3 className="text-xl lg:text-3xl font-black text-white mb-3 tracking-tight uppercase">Master of Computer Applications</h3>
                                        <p className="text-zinc-500 text-sm lg:text-base leading-relaxed font-light">
                                            Advancing core competencies in distributed systems, advanced database management, and enterprise application development.
                                        </p>
                                    </div>
                                </div>
                            </ReEnterMotion>

                            <ReEnterMotion
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="group relative"
                            >
                                <div className="hidden lg:block absolute -inset-6 bg-secondary/5 rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                <div className="relative flex flex-col sm:flex-row gap-8">
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: -5 }}
                                        className="w-16 h-16 shrink-0 p-4 bg-secondary/10 rounded-2xl text-secondary flex items-center justify-center border border-secondary/20 shadow-[0_0_20px_rgba(0,212,255,0.1)]"
                                    >
                                        <GraduationCap size={32} />
                                    </motion.div>
                                    <div>
                                        <div className="text-[10px] font-black text-secondary uppercase tracking-widest mb-2 px-2 py-0.5 rounded-md bg-secondary/5 w-fit">Accomplished</div>
                                        <h3 className="text-xl lg:text-3xl font-black text-white mb-3 tracking-tight uppercase">BSc Computer Science</h3>
                                        <p className="text-zinc-500 text-sm lg:text-base leading-relaxed font-light">
                                            Solidified the foundations of programming, algorithms, and software engineering principles with a high academic standard.
                                        </p>
                                    </div>
                                </div>
                            </ReEnterMotion>
                        </div>
                    </div>

                    {/* Right Side - Vision & Stats */}
                    <ReEnterMotion
                        className="lg:col-span-7 lg:order-2"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="glass-morphism p-8 lg:p-16 rounded-[40px] lg:rounded-[60px] relative overflow-hidden group">
                            {/* Decorative Circle - Disabled on mobile */}
                            <div className="hidden lg:block absolute -top-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-all duration-700" />

                            <div className="relative z-10">
                                <Target className="text-primary mb-8 hidden lg:block" size={48} />
                                <h3 className="text-2xl lg:text-3xl font-black text-white mb-6 lg:mb-8 tracking-tight">MISSION STATEMENT</h3>
                                <p className="text-lg lg:text-2xl text-zinc-300 font-light leading-relaxed mb-8 lg:mb-12">
                                    "My goal is to continuously grow as a backend developer by applying strong academic foundations while building real-world backend systems."
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-white/5 pt-8 lg:pt-12">
                                    <div className="space-y-2">
                                        <div className="text-[10px] font-black text-white uppercase tracking-widest">Quality Assurance</div>
                                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: "95%" }}
                                                className="h-full bg-primary"
                                                transition={{ duration: 1.5, ease: "easeOut" }}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="text-[10px] font-black text-white uppercase tracking-widest">Clean Architecture</div>
                                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: "90%" }}
                                                className="h-full bg-secondary"
                                                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="text-[10px] font-black text-white uppercase tracking-widest">Efficiency</div>
                                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: "92%" }}
                                                className="h-full bg-white"
                                                transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ReEnterMotion>

                </div>
            </div>
        </section>
    );
};

export default About;
