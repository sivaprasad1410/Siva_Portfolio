import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Loader = ({ finishLoading }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const duration = 2200;
        const intervalTime = 25;
        const increment = 100 / (duration / intervalTime);

        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => {
                        finishLoading();
                    }, 300);
                    return 100;
                }
                return prev + increment;
            });
        }, intervalTime);

        return () => clearInterval(timer);
    }, [finishLoading]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-[#030014] select-none"
        >
            <div className="flex flex-col items-center w-full max-w-[320px] px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: [0, -6, 0]
                    }}
                    transition={{
                        opacity: { duration: 1.2, ease: "easeOut" },
                        scale: { duration: 1.2, ease: "easeOut" },
                        y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="mb-1"
                >
                    <h1 className="text-3xl md:text-4xl font-light tracking-[0.18em] text-white uppercase">
                        Developer <span className="font-bold text-cyan-400">Siva</span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ delay: 0.7, duration: 1 }}
                    className="text-[10px] md:text-xs tracking-[0.4em] text-white uppercase mb-20"
                >
                    Initializing portfolio...
                </motion.p>

                <div className="w-full">
                    <div className="flex justify-between items-end mb-3 px-1">
                        <span className="text-[10px] font-bold text-cyan-400/90 uppercase tracking-widest">
                            Loading:
                        </span>
                        <span className="text-[11px] font-mono font-bold text-cyan-400">
                            {Math.round(progress)}%
                        </span>
                    </div>

                    <div className="relative h-[6px] w-full bg-white/5 rounded-full overflow-hidden p-[1px] border border-white/10 shadow-inner">
                        <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: `${progress}%` }}
                            transition={{ ease: "linear", duration: 0.1 }}
                            className="h-full bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.4)]"
                        />
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Loader;
