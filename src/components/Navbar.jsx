import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [activeItem, setActiveItem] = useState("Home");
    const [hoveredItem, setHoveredItem] = useState(null);

    const [isTransitioning, setIsTransitioning] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // Restore scroll tracking for active state
            const sections = ["home", "about", "skills", "projects", "architecture", "contact"];
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 200 && rect.bottom >= 200) {
                        setActiveItem(section.charAt(0).toUpperCase() + section.slice(1));
                        break;
                    }
                }
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Architecture", href: "#architecture" },
        { name: "Contact", href: "#contact" },
    ];

    const easedScrollTo = (id) => {
        const targetElement = document.getElementById(id);
        if (!targetElement) return;

        const isMobile = window.innerWidth < 768;
        const targetY = targetElement.getBoundingClientRect().top + window.scrollY;

        if (isMobile) {
            window.scrollTo({
                top: targetY,
                behavior: 'smooth'
            });
            setTimeout(() => {
                window.dispatchEvent(new CustomEvent("section-focus", { detail: { sectionId: id } }));
            }, 500);
            return;
        }

        const startY = window.scrollY;
        const difference = targetY - startY;
        const startTime = performance.now();
        const duration = 1400; // Slightly slower for more confidence

        // More sophisticated easing for "slow-in, smooth-out"
        const easing = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            window.scrollTo(0, startY + difference * easing(progress));
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                setIsTransitioning(false);
                window.dispatchEvent(new CustomEvent("section-focus", { detail: { sectionId: id } }));
            }
        };

        requestAnimationFrame(step);
    };

    const handleNavClick = (e, href) => {
        e.preventDefault();
        const id = href.replace("#", "");

        // Elite micro-delay (60ms)
        setTimeout(() => {
            setIsTransitioning(true);
            setActiveItem(id.charAt(0).toUpperCase() + id.slice(1));
            easedScrollTo(id);
        }, 60);

        setIsOpen(false);
    };

    const currentDisplayItem = hoveredItem || activeItem;

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-[60] w-[95%] lg:w-fit transition-all duration-1000 ${scrolled
                ? "py-2 bg-[#030014]/40 backdrop-blur-3xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] border border-white/10 rounded-full"
                : "py-4 bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between lg:justify-start gap-12">
                <motion.div
                    className="flex items-center gap-0 cursor-pointer group"
                    onClick={() => easedScrollTo("home")}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                >
                    <span className="text-lg lg:text-xl font-black tracking-tight text-white transition-colors duration-500 uppercase brand-glow py-1">SIVA</span>
                </motion.div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-1 p-1 bg-white/[0.02] border border-white/[0.05] rounded-full px-2 relative overflow-hidden backdrop-blur-3xl">
                    {navItems.map((item, i) => (
                        <motion.a
                            key={i}
                            href={item.href}
                            onClick={(e) => handleNavClick(e, item.href)}
                            onMouseEnter={() => !isTransitioning && setHoveredItem(item.name)}
                            onMouseLeave={() => setHoveredItem(null)}
                            whileTap={{ scale: 0.98, brightness: 1.2 }}
                            className={`px-6 py-2.5 text-[10px] lg:text-[11px] font-black uppercase tracking-[0.3em] transition-all duration-700 relative z-10 ${currentDisplayItem === item.name
                                ? "text-white"
                                : isTransitioning
                                    ? "text-zinc-600 opacity-40"
                                    : "text-zinc-500 hover:text-white/80"
                                }`}
                        >
                            <span className="relative z-10">{item.name}</span>
                            {currentDisplayItem === item.name && (
                                <motion.div
                                    layoutId="nav-indicator"
                                    className="absolute inset-0 bg-primary/10 rounded-full"
                                    style={{
                                        boxShadow: "0 0 20px 2px rgba(112,0,255,0.2)"
                                    }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 100,
                                        damping: 20,
                                        mass: 1,
                                        restDelta: 0.001
                                    }}
                                />
                            )}
                        </motion.a>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <motion.a
                        href="#contact"
                        onClick={(e) => handleNavClick(e, "#contact")}
                        whileHover={{ y: -1, background: "rgba(255,255,255,0.08)", borderColor: "rgba(255,255,255,0.1)" }}
                        whileTap={{ scale: 0.98 }}
                        className="hidden md:block px-6 py-2.5 border border-white/5 bg-white/5 rounded-full text-white/80 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500"
                    >
                        Contact Me
                    </motion.a>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white/60 p-2 hover:text-white transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="md:hidden fixed inset-0 bg-[#030014]/98 backdrop-blur-3xl z-[70] flex flex-col items-center justify-center gap-8 h-screen"
                    >
                        {/* Ambient Glow for Mobile Menu */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/20 rounded-full blur-[100px] pointer-events-none" />

                        <button
                            className="absolute top-10 right-10 text-white/40 hover:text-white p-3 bg-white/5 rounded-2xl border border-white/5"
                            onClick={() => setIsOpen(false)}
                        >
                            <X size={28} />
                        </button>
                        {navItems.map((item, i) => (
                            <motion.a
                                key={i}
                                href={item.href}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1, transition: { delay: i * 0.1 } }}
                                onClick={(e) => handleNavClick(e, item.href)}
                                className={`text-2xl font-black uppercase tracking-[0.4em] transition-all py-3 ${activeItem === item.name ? "text-primary shadow-[0_0_20px_rgba(112,0,255,0.3)]" : "text-white/60"}`}
                            >
                                {item.name}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
