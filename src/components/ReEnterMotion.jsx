import { motion } from "framer-motion";
import React, { useState } from "react";

export const ReEnterMotion = ({
    children,
    initial,
    whileInView,
    transition,
    className,
    viewport = { amount: 0.1, once: false },
    as = "div",
    ...props
}) => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const [hasEntered, setHasEntered] = useState(false);

    // Simplified re-enter for mobile to ensure smoothness
    const microInitial = isMobile ? { opacity: 0.9, y: 5 } : {
        opacity: 0.8,
        y: 10,
        x: 0,
        filter: "blur(0px)"
    };

    const microTransition = {
        duration: isMobile ? 0.3 : 0.5,
        ease: "easeOut"
    };

    const MotionComponent = motion[as];

    return (
        <MotionComponent
            initial={hasEntered ? microInitial : initial}
            whileInView={whileInView}
            onViewportLeave={() => !isMobile && setHasEntered(true)} // Disable re-animating on mobile for performance
            viewport={{
                ...viewport,
                amount: isMobile ? 0.05 : viewport.amount,
                once: isMobile ? true : viewport.once // Only animate once on mobile
            }}
            transition={hasEntered ? microTransition : transition}
            className={className}
            {...props}
        >
            {children}
        </MotionComponent>
    );
};
