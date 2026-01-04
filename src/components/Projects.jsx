import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, ExternalLink, Code2, Server, Database, Cpu } from "lucide-react";
import { ReEnterMotion } from "./ReEnterMotion";

const projects = [
    {
        title: "DISTRIBUTED LEDGER",
        subtitle: "Enterprise Backend Architecture",
        description: "A high-concurrency financial ledger system built with Spring Boot and PostgreSQL, featuring ACID transaction guarantees and distributed locking mechanisms.",
        tech: ["Java", "Spring Boot", "PostgreSQL", "Docker"],
        github: "https://github.com/sivaprasad1410",
        live: "#",
        icon: <Database className="text-primary" size={24} />,
        size: "large"
    },
    {
        title: "NEURAL API GATEWAY",
        subtitle: "Security & Traffic Protocol",
        description: "Custom API Gateway implementation with JWT authentication, rate limiting, and dynamic service discovery for microservices.",
        tech: ["Java", "Spring Cloud", "Redis", "Resilience4j"],
        github: "https://github.com/sivaprasad1410",
        live: "#",
        icon: <Server className="text-secondary" size={24} />,
        size: "medium"
    },
    {
        title: "ASYNC DATA ENGINE",
        subtitle: "Real-time Processing",
        description: "Efficient data processing engine utilizing Java Streams and CompletableFuture for heavy-duty batch processing and CSV analysis.",
        tech: ["Java 17", "Spring Batch", "Hibernate", "JUnit"],
        github: "https://github.com/sivaprasad1410",
        live: "#",
        icon: <Cpu className="text-orange-400" size={24} />,
        size: "medium"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 lg:py-40 relative overflow-visible bg-[#030014]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16 lg:mb-24 px-1">
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-center gap-4 mb-6"
                    >
                        <div className="w-10 lg:w-16 h-[1px] bg-secondary/40" />
                        <span className="text-secondary/60 font-black uppercase tracking-[0.5em] text-[10px] lg:text-xs">Deployment History</span>
                    </motion.div>
                    <div className="overflow-hidden">
                        <motion.h2
                            initial={{ y: "100%" }}
                            whileInView={{ y: 0 }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                            viewport={{ once: true }}
                            className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white tracking-tight leading-[1.1] uppercase py-4"
                        >
                            System <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-white to-primary pb-2 px-1">Deployments</span>
                        </motion.h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const ProjectCard = ({ project, index }) => {
    const cardRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [20, -20]);

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            viewport={{ once: true }}
            className={`group relative flex flex-col p-8 lg:p-10 rounded-[32px] lg:rounded-[48px] bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all duration-700 overflow-hidden ${project.size === "large" ? "md:col-span-2 lg:col-span-1" : ""
                }`}
        >
            {/* Decorative Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-[80px] group-hover:bg-primary/10 transition-all duration-700" />

            <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center justify-between mb-8 lg:mb-12">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:border-primary/30 transition-colors">
                        {project.icon}
                    </div>
                    <div className="flex gap-4">
                        <motion.a
                            href={project.github}
                            target="_blank"
                            whileHover={{ scale: 1.1, color: "#fff" }}
                            className="text-zinc-500 transition-colors"
                        >
                            <Github size={20} />
                        </motion.a>
                        <motion.a
                            href={project.live}
                            whileHover={{ scale: 1.1, color: "#fff" }}
                            className="text-zinc-500 transition-colors"
                        >
                            <ExternalLink size={20} />
                        </motion.a>
                    </div>
                </div>

                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500 mb-2">{project.subtitle}</div>
                <h3 className="text-2xl lg:text-3xl font-black text-white mb-6 tracking-tight group-hover:text-primary transition-colors duration-500">{project.title}</h3>
                <p className="text-zinc-500 text-sm lg:text-base font-light leading-relaxed mb-10 flex-grow">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 lg:gap-3 mt-auto">
                    {project.tech.map((t, i) => (
                        <span key={i} className="px-3 lg:px-4 py-1.5 rounded-full bg-white/5 border border-white/5 text-[9px] lg:text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:border-primary/20 group-hover:text-primary/80 transition-all">
                            {t}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default Projects;
