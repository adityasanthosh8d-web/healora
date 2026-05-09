import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const FloatingComponent = ({ children, delay = 0, className = "" }) => {
  const [duration, setDuration] = useState(15);
  
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDuration(10 + Math.random() * 5);
  }, []);
  
  return (
    <motion.div
      animate={{
        y: [0, -15, 0, -10, 0],
        x: [0, 5, -5, 3, 0],
        rotate: [0, 1, -1, 0.5, 0],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default FloatingComponent;
