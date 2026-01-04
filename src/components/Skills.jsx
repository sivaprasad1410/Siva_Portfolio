import React from "react";
import { motion } from "framer-motion";
import { ReEnterMotion } from "./ReEnterMotion";
import { Coffee, Code, Layers, Database, ShieldCheck, Cpu } from "lucide-react";

const Skills = ({ headingControls }) => {
    const skillset = [
        {
            name: "Java Engineering",
            icon: <Coffee size={40} />,
            desc: "Strong foundations in object-oriented programming, concurrency concepts, and JVM fundamentals.",
            tags: ["JDK 21", "Streams", "Multithreading"],
            color: "from-orange-500 to-red-500"
        },
        {
            name: "Spring Ecosystem",
            icon: <Layers size={40} />,
            desc: "Building and learning to develop RESTful APIs and backend services using the Spring ecosystem.",
            tags: ["Spring Boot", "Spring Security", "JPA"],
            color: "from-green-400 to-emerald-600"
        },
        {
            name: "Database Systems",
            icon: <Database size={40} />,
            desc: "Writing optimized queries, relational data modeling, and maintaining data integrity.",
            tags: ["MySQL", "PostgreSQL", "NoSQL"],
            color: "from-blue-400 to-indigo-600"
        },
        {
            name: "Python Automation",
            icon: <Cpu size={40} />,
            desc: "Using Python for scripting, data processing, and backend automation tasks.",
            tags: ["FastAPI", "Pandas", "Automation"],
            color: "from-yellow-400 to-orange-500"
        },
        {
            name: "Quality Assurance",
            icon: <ShieldCheck size={40} />,
            desc: "Practicing unit testing and test automation to improve backend reliability.",
            tags: ["JUnit", "Mockito", "Selenium"],
            color: "from-purple-400 to-pink-600"
        },
        {
            name: "System Architecture",
            icon: <Code size={40} />,
            desc: "Learning to design decoupled, maintainable, and scalable backend systems.",
            tags: ["Design Patterns", "Clean Code", "SOLID"],
            color: "from-cyan-400 to-primary"
        },
    ];

    return (
        <section className="py-20 lg:py-40 bg-[#030014] relative overflow-visible">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col items-center mb-16 lg:mb-32 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="w-16 h-16 lg:w-24 lg:h-24 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 mb-10 lg:mb-12 shadow-[0_0_50px_rgba(112,0,255,0.2)]"
                    >
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        >
                            <Cpu className="text-primary" size={window.innerWidth < 768 ? 32 : 48} />
                        </motion.div>
                    </motion.div>

                    <motion.h2
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white tracking-tight leading-[1.1] mb-4 pb-4 overflow-hidden"
                    >
                        {["BACKEND DEVELOPMENT", "FOUNDATIONS"].map((line, i) => (
                            <motion.span
                                key={i}
                                variants={{
                                    hidden: { y: "100%", opacity: 0 },
                                    visible: {
                                        y: 0,
                                        opacity: 1,
                                        transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: i * 0.2 }
                                    }
                                }}
                                className={`inline-block mr-4 py-1 px-1 ${i === 1 ? "text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary pb-2" : ""}`}
                            >
                                {line}
                            </motion.span>
                        ))}
                    </motion.h2>
                    <div className="h-[2px] w-24 lg:w-48 bg-gradient-to-r from-transparent via-primary/50 to-transparent blur-[1px]" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
                    {skillset.map((skill, i) => (
                        <ReEnterMotion
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05, duration: 0.6 }}
                            whileHover={window.innerWidth >= 768 ? {
                                y: -10,
                                rotateX: 5,
                                rotateY: 5,
                                transition: { duration: 0.4, ease: "easeOut" }
                            } : {}}
                            whileTap={{ scale: 0.98 }}
                            className="group relative p-1 rounded-[32px] lg:rounded-[40px] bg-white/5 border border-white/5 lg:hover:border-primary/20 transition-all duration-500 overflow-visible preserve-3d"
                        >
                            {/* Hover Glow Effect - Desktop Only */}
                            <div className={`hidden lg:block absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-[40px] blur-xl`} />

                            <div className="p-8 lg:p-10 relative z-10">
                                <motion.div
                                    className={`w-16 h-16 lg:w-20 lg:h-20 rounded-2xl flex items-center justify-center mb-6 lg:mb-10 bg-gradient-to-br ${skill.color} p-[1px]`}
                                    whileHover={{ rotate: 10, scale: 1.1 }}
                                >
                                    <div className="w-full h-full bg-[#030014] rounded-2xl flex items-center justify-center text-white/80 group-hover:text-white transition-colors">
                                        {React.cloneElement(skill.icon, { size: window.innerWidth < 768 ? 30 : 40 })}
                                    </div>
                                </motion.div>

                                <h3 className="text-xl lg:text-2xl font-black text-white mb-3 lg:mb-4 tracking-tight uppercase leading-tight">{skill.name}</h3>
                                <p className="text-zinc-500 text-sm leading-relaxed mb-6 lg:mb-8 font-light lg:group-hover:text-zinc-400 transition-colors line-clamp-3">
                                    {skill.desc}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {skill.tags.map((tag, j) => (
                                        <span
                                            key={j}
                                            className="px-3 py-1 bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-widest text-zinc-400 rounded-lg lg:group-hover:border-primary/30 transition-colors"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </ReEnterMotion>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
