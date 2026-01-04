import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useAnimation, useInView, useScroll, useSpring, useTransform } from "framer-motion";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ProfileSnapshot from "./components/ProfileSnapshot";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import BackendViz from "./components/BackendViz";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// Magnetic Butterfly Effect Component
const WorldOverlay = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Cinematic Noise Texture */}
      <div className="absolute inset-0 noise-texture opacity-[0.03] z-[1]" />

      {/* Ambient Gradient Oozes */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[120px] mix-blend-screen"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -50, 0],
          y: [0, 30, 0]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-secondary/10 rounded-full blur-[120px] mix-blend-screen"
      />

      {/* Elegant Particles */}
      {[...Array(isMobile ? 12 : 25)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-[1px] h-[1px] bg-white rounded-full"
          initial={{
            x: Math.random() * 100 + "vw",
            y: Math.random() * 100 + "vh",
            opacity: 0
          }}
          animate={{
            y: [null, (Math.random() * -20 - 10) + "vh"],
            opacity: [0, 0.4, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut"
          }}
          style={{
            boxShadow: "0 0 8px 1px rgba(255, 255, 255, 0.3)"
          }}
        />
      ))}
    </div>
  );
};

const SectionWrapper = ({ children, id }) => {
  const ref = React.useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Cinematic scroll progress (normalized for mid-screen focus)
  const springConfig = { stiffness: 60, damping: 40, restDelta: 0.001 };
  const springProgress = useSpring(scrollYProgress, springConfig);

  // Cinematic Entry Properties - Slightly adjusted for better viewport clearance
  const opacity = useTransform(springProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);
  const scale = useTransform(springProgress, [0, 0.2, 0.8, 1], [0.99, 1, 1, 0.99]);
  const y = useTransform(springProgress, [0, 0.2, 0.8, 1], [30, 0, 0, -30]);
  const blur = useTransform(springProgress, [0, 0.15, 0.85, 1], ["blur(12px)", "blur(0px)", "blur(0px)", "blur(12px)"]);

  // Subtle Parallax / Depth Lag for children - Reduced to prevent intersection
  const contentY = useTransform(springProgress, [0, 1], [10, -10]);

  return (
    <motion.div
      ref={ref}
      id={id}
      style={{
        opacity,
        scale,
        y,
        filter: blur,
        perspective: "1500px",
        scrollMarginTop: "120px"
      }}
      className="relative w-full overflow-visible py-16 lg:py-32"
    >
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 w-full px-1"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [loading]);

  return (
    <div className="relative z-10 bg-[#030014] text-white selection:bg-primary/50 selection:text-white antialiased">
      <AnimatePresence>
        {loading && <Loader key="loader" finishLoading={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && <WorldOverlay />}
      {!loading && <div className="vignette" />}

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navbar />
          <main>
            <SectionWrapper id="home">
              <Hero />
            </SectionWrapper>
            <SectionWrapper id="about">
              <About />
            </SectionWrapper>
            <SectionWrapper id="snapshot">
              <ProfileSnapshot />
            </SectionWrapper>
            <SectionWrapper id="skills">
              <Skills />
            </SectionWrapper>
            <SectionWrapper id="projects">
              <Projects />
            </SectionWrapper>
            <SectionWrapper id="architecture">
              <BackendViz />
            </SectionWrapper>
            <SectionWrapper id="contact">
              <Contact />
            </SectionWrapper>
          </main>
          <Footer />
        </motion.div>
      )}
    </div>
  );
}

export default App;
