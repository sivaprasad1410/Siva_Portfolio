import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail, ArrowUpCircle } from "lucide-react";

const Footer = () => {
    const [time, setTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }));

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative pt-20 lg:pt-40 pb-12 lg:pb-16 bg-[#030014] overflow-visible">
            {/* Ambient Background Glow */}
            <div className="absolute bottom-0 left-1/4 translate-y-1/2 w-[50%] h-[300px] bg-primary/20 blur-[150px] pointer-events-none rounded-full" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-20 lg:mb-32">

                    {/* Brand & Mission */}
                    <div className="lg:col-span-12 mb-10 lg:mb-16">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1.2 }}
                            className="flex flex-col items-center text-center"
                        >
                            <h2 className="text-xl sm:text-4xl lg:text-5xl xl:text-7xl font-black text-white tracking-tight mb-8 lg:mb-12 leading-[1.2] uppercase py-4 px-1 overflow-hidden">
                                BUILDING STRONG <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary pb-2 px-1">BACKEND FOUNDATIONS</span> FOR SCALABLE SYSTEMS
                            </h2>
                            <div className="h-[1px] w-24 lg:w-48 bg-white/10 mb-12" />
                        </motion.div>
                    </div>

                    {/* Meta Data Columns */}
                    <div className="lg:col-span-4 space-y-8 lg:space-y-12">
                        <div>
                            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 mb-4 opacity-50">Local Protocol</div>
                            <div className="text-3xl lg:text-4xl font-black text-white tabular-nums tracking-tight">{time}</div>
                        </div>
                        <div className="flex gap-4">
                            {[
                                { name: "LinkedIn", icon: <Linkedin size={20} />, href: "https://www.linkedin.com/in/siva-prasad-aa9674357/" },
                                { name: "GitHub", icon: <Github size={20} />, href: "https://github.com/sivaprasad1410" },
                                { name: "Email", icon: <Mail size={20} />, href: "mailto:sharsiv1410@gmail.com" }
                            ].map((item, i) => (
                                <motion.a
                                    key={i}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -3, background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.1)" }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-12 h-12 lg:w-14 lg:h-14 rounded-2xl border border-white/5 bg-white/5 flex items-center justify-center text-white/50 hover:text-white transition-all duration-500"
                                >
                                    {item.icon}
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-4 lg:col-start-9 space-y-8 text-center lg:text-right">
                        <div>
                            <div className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600 mb-4 opacity-50">Mission Brief</div>
                            <p className="text-zinc-500 text-sm lg:text-base font-light leading-relaxed">
                                Java Engineering. Spring Boot Systems. Relational & Distributed Architectures. Junior by position, elite by intent.
                            </p>
                        </div>
                        <motion.div
                            viewport={{ once: true }}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="inline-flex items-center gap-4 px-6 py-2.5 rounded-full bg-white/5 border border-white/5"
                        >
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500/80">Available for Protocol</span>
                        </motion.div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-10 lg:pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] text-zinc-600">
                    <div className="opacity-50 text-center md:text-left">
                        © {new Date().getFullYear()} SIVAPRASAD R // DEVELOPER GROWTH PROTOCOL
                    </div>
                    <motion.button
                        onClick={scrollToTop}
                        whileHover={{ y: -4, color: "#fff" }}
                        className="flex items-center gap-4 group transition-colors"
                    >
                        <span>Back to Summit ↑</span>
                    </motion.button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
