import React from "react";
import { motion } from "framer-motion";
import { Server, Database, Globe, Shield, Zap } from "lucide-react";

const BackendViz = () => {
    return (
        <section className="py-20 lg:py-40 relative overflow-hidden bg-[#030014]">
            {/* Background Grid */}
            <div className="absolute inset-0 z-0 opacity-10">
                <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)", backgroundSize: "40px 40px" }} />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16 lg:mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-4 justify-center mb-6"
                    >
                        <div className="w-8 h-[1px] bg-primary/40" />
                        <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px]">Real-time Architecture</span>
                        <div className="w-8 h-[1px] bg-primary/40" />
                    </motion.div>
                    <h2 className="text-4xl lg:text-7xl font-black text-white uppercase tracking-tight">System <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Ecosystem</span></h2>
                </div>

                <div className="relative h-[400px] lg:h-[600px] flex items-center justify-center">
                    {/* Central API Gateway */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="relative z-20 p-8 lg:p-12 glass-morphism rounded-[40px] border border-white/10 shadow-[0_0_100px_rgba(112,0,255,0.1)] group"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-[40px] blur opacity-20 group-hover:opacity-40 transition-opacity" />
                        <Server className="text-primary mb-4 lg:mb-6" size={48} />
                        <h3 className="text-xl lg:text-2xl font-black text-white uppercase tracking-wider">Spring Gateway</h3>
                        <p className="text-[10px] text-zinc-500 font-black tracking-widest uppercase mt-2">Central Authority</p>
                    </motion.div>

                    {/* Orbiting Services */}
                    <OrbitingNode icon={<Globe />} label="Users (Internet)" delay={0} distance={window.innerWidth < 768 ? 140 : 260} duration={30} color="text-cyan-400" />
                    <OrbitingNode icon={<Database />} label="Database (PostgreSQL)" delay={10} distance={window.innerWidth < 768 ? 140 : 260} duration={30} color="text-indigo-400" />
                    <OrbitingNode icon={<Shield />} label="Authentication (Login Validation)" delay={20} distance={window.innerWidth < 768 ? 140 : 260} duration={30} color="text-purple-400" />

                    {/* Data Lines (Static visual) */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] rounded-full border border-white/5 border-dashed animate-[spin_60s_linear_infinite]" />
                        <div className="w-[280px] h-[280px] lg:w-[480px] lg:h-[480px] rounded-full border border-white/5 border-dashed animate-[spin_40s_linear_infinite_reverse]" />
                    </div>
                </div>
            </div>
        </section>
    );
};

const OrbitingNode = ({ icon, label, delay, distance, duration, color }) => {
    return (
        <motion.div
            className="absolute flex flex-col items-center justify-center pointer-events-none"
            initial={{ x: "-50%", y: "-50%", left: "50%", top: "50%" }}
            animate={{
                rotate: 360,
            }}
            transition={{
                duration,
                repeat: Infinity,
                ease: "linear",
                delay: -delay,
            }}
            style={{
                width: distance * 2,
                height: distance * 2,
            }}
        >
            <div className="absolute top-0 left-1/2 -translate-x-1/2">
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration, repeat: Infinity, ease: "linear", delay: -delay }}
                    className="flex flex-col items-center gap-3 lg:gap-4"
                >
                    <div className={`p-4 lg:p-6 bg-[#030014] border border-white/10 rounded-2xl lg:rounded-3xl shadow-2xl relative group`}>
                        <div className={`absolute -inset-0.5 bg-gradient-to-br from-white/10 to-transparent rounded-2xl opacity-50`} />
                        <div className={`${color} relative z-10`}>
                            {React.cloneElement(icon, { size: 28 })}
                        </div>
                    </div>
                    <span className="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.4em] text-white/40 whitespace-nowrap">{label}</span>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default BackendViz;
