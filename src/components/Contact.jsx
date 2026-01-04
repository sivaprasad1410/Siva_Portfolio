import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ReEnterMotion } from "./ReEnterMotion";
import { Send, MapPin, Mail, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const Contact = ({ headingControls }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [status, setStatus] = useState("idle"); // idle, submitting, success, error
    const [errors, setErrors] = useState({});

    const validate = () => {
        let newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Name is required";

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = "Invalid email format";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Message is required";
        } else if (formData.message.trim().length < 10) {
            newErrors.message = "Minimum 10 characters required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        setStatus("submitting");

        // Simulate a slight delay for elite feel
        setTimeout(() => {
            const subject = encodeURIComponent("Portfolio Contact Request");
            const body = encodeURIComponent(
                `Name: ${formData.name}\n` +
                `Email: ${formData.email}\n\n` +
                `Message:\n${formData.message}`
            );
            const mailtoLink = `mailto:sharsiv1410@gmail.com?subject=${subject}&body=${body}`;

            window.location.href = mailtoLink;
            setStatus("success");

            // Reset after success
            setTimeout(() => setStatus("idle"), 5000);
        }, 800);
    };

    return (
        <section className="py-20 lg:py-40 bg-[#030014] relative overflow-visible">
            {/* Background Orbs - Desktop Only for performance */}
            <div className="hidden lg:block absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

                    <div className="flex flex-col">
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="flex items-center gap-4 mb-6 lg:mb-8"
                        >
                            <div className="w-10 lg:w-16 h-[1px] bg-primary/40" />
                            <span className="text-primary/60 font-black uppercase tracking-[0.5em] text-[10px] lg:text-xs">Origin Signal</span>
                        </motion.div>
                        <motion.h2
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="text-3xl sm:text-6xl lg:text-7xl xl:text-7xl font-black text-white tracking-tight leading-[1.1] mb-8 lg:mb-12 pb-4 overflow-visible"
                        >
                            {["LET'S START", "CONVERSATION"].map((line, i) => (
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
                                    className={`inline-block mr-4 py-1 px-1 pr-10 ${i === 1 ? "text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary pb-2" : ""}`}
                                >
                                    {line}
                                </motion.span>
                            ))}
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
                            className="text-zinc-500 text-lg lg:text-2xl leading-relaxed max-w-lg mb-12 lg:mb-20 font-light"
                        >
                            Ready to bring elite backend fundamentals and a high-precision mindset to your project. Initiate the sequence below.
                        </motion.p>

                        <div className="space-y-6 lg:space-y-10">
                            <a
                                href="mailto:sharsiv1410@gmail.com"
                                className="flex items-center gap-6 group cursor-pointer"
                                aria-label="Send Email"
                            >
                                <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-primary lg:group-hover:bg-primary lg:group-hover:text-white transition-all duration-500">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-1">Electronic Mail</div>
                                    <div className="text-lg lg:text-xl font-bold text-white tracking-tight">sharsiv1410@gmail.com</div>
                                </div>
                            </a>
                            <div className="flex items-center gap-6 group">
                                <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-secondary lg:group-hover:bg-secondary lg:group-hover:text-white transition-all duration-500">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-1">Located In</div>
                                    <div className="text-lg lg:text-xl font-bold text-white tracking-tight">Nagercoil, Kanyakumari</div>
                                    <div className="text-lg lg:text-xl font-bold text-white tracking-tight">Tamil Nadu, India</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <ReEnterMotion
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="glass-morphism p-8 lg:p-12 rounded-[40px] lg:rounded-[50px] border border-white/5 bg-gradient-to-br from-white/5 to-transparent relative"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6 lg:space-y-8">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
                                <div className="space-y-3 lg:space-y-4">
                                    <div className="flex justify-between items-center ml-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Identified As</label>
                                        {errors.name && <span className="text-[8px] lg:text-[10px] text-red-500 uppercase font-black tracking-widest whitespace-nowrap">{errors.name}</span>}
                                    </div>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Your Name"
                                        autoComplete="name"
                                        className={`w-full px-6 lg:px-8 py-4 lg:py-5 bg-white/5 border ${errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-white/5 focus:border-primary/50'} rounded-2xl text-white focus:outline-none transition-colors placeholder:text-zinc-700 text-sm font-medium`}
                                    />
                                </div>
                                <div className="space-y-3 lg:space-y-4">
                                    <div className="flex justify-between items-center ml-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Communication Link</label>
                                        {errors.email && <span className="text-[8px] lg:text-[10px] text-red-500 uppercase font-black tracking-widest whitespace-nowrap">{errors.email}</span>}
                                    </div>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Your Email"
                                        autoComplete="email"
                                        className={`w-full px-6 lg:px-8 py-4 lg:py-5 bg-white/5 border ${errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-white/5 focus:border-primary/50'} rounded-2xl text-white focus:outline-none transition-colors placeholder:text-zinc-700 text-sm font-medium`}
                                    />
                                </div>
                            </div>

                            <div className="space-y-3 lg:space-y-4">
                                <div className="flex justify-between items-center ml-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Project Brief</label>
                                    {errors.message && <span className="text-[8px] lg:text-[10px] text-red-500 uppercase font-black tracking-widest whitespace-nowrap">{errors.message}</span>}
                                </div>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    placeholder="Tell me about your system requirements..."
                                    className={`w-full px-6 lg:px-8 py-4 lg:py-6 bg-white/5 border ${errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-white/5 focus:border-primary/50'} rounded-2xl lg:rounded-3xl text-white focus:outline-none transition-colors placeholder:text-zinc-700 resize-none text-sm font-medium`}
                                />
                            </div>

                            <div className="relative pt-2">
                                <motion.button
                                    type="submit"
                                    disabled={status === "submitting"}
                                    whileHover={status === "idle" ? { y: -2, background: "linear-gradient(to right, #7000ff, #00d4ff)", shadow: "0 10px 40px -10px rgba(112,0,255,0.5)", transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } } : {}}
                                    whileTap={status === "idle" ? { scale: 0.98, brightness: 1.1 } : {}}
                                    className={`w-full py-5 lg:py-6 rounded-2xl text-white font-black uppercase tracking-[0.3em] flex items-center justify-center gap-4 shadow-xl text-xs lg:text-sm transition-all duration-300 ${status === "submitting" ? "bg-zinc-800 cursor-not-allowed" : "bg-gradient-to-r from-primary to-secondary"}`}
                                >
                                    {status === "idle" && (
                                        <>
                                            <Send size={20} />
                                            Contact Me
                                        </>
                                    )}
                                    {status === "submitting" && (
                                        <>
                                            <Loader2 size={20} className="animate-spin text-white" />
                                            Transmitting...
                                        </>
                                    )}
                                    {status === "success" && (
                                        <>
                                            <CheckCircle size={20} />
                                            Email Client Launched
                                        </>
                                    )}
                                </motion.button>

                                <AnimatePresence>
                                    {status === "success" && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-full text-center"
                                        >
                                            <span className="text-[10px] font-black uppercase tracking-widest text-primary">Your message is ready to be sent.</span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </form>
                    </ReEnterMotion>
                </div>
            </div>
        </section >
    );
};

export default Contact;
