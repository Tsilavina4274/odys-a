import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useRef, useEffect } from 'react';

const Hero = () => {
  const logoRef = useRef(null);
  const [ref, inView] = useInView({
    threshold: 0.5,
    triggerOnce: false // Permet de retrigger l'animation
  });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [inView, controls]);

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section
      ref={ref}
      className="border-0 relative min-h-screen flex items-center justify-center bg-black overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/couverture.jpg"
          alt="Background"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={container}
        >
          {/* Logo */}
          <motion.div variants={item} className="flex justify-center items-center gap-3 mb-8">
            <img 
              ref={logoRef}
              src="/logo.png" 
              alt="Logo" 
              className="w-14 h-14 object-contain"
              onError={() => logoRef.current.src = "/logo-fallback.png"}
            />
            <span className="text-white font-bold text-2xl">Odysséa</span>
          </motion.div>

          {/* Title */}
          <motion.h1 variants={item} className="text-white text-4xl md:text-5xl lg:text-6xl font-black uppercase mb-8">
            <div>TROUVE TON <span className="text-orange-500">UNIVERSITÉ</span></div>
            <div>IDÉALE EN QUELQUES <span className="text-cyan-400">CLICS</span></div>
          </motion.h1>

          {/* Description */}
          <motion.p variants={item} className="text-gray-200 mx-auto max-w-2xl text-lg mb-12">
            Odysséa connecte lycéens et universités pour faciliter ton orientation post-bac.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={item} className="flex justify-center gap-6 mb-16">
            <button className="bg-orange-500 hover:bg-orange-600 px-8 py-3 text-white font-bold rounded-full transition-all">
              EN SAVOIR PLUS
            </button>
            <button className="bg-cyan-400 hover:bg-cyan-500 px-8 py-3 text-black font-bold rounded-full transition-all">
              COMMENCER
            </button>
          </motion.div>
        </motion.div>

        {/* Bottom effect */}
        <div className="absolute inset-x-0 -bottom-20 h-64 bg-cyan-400/20 rounded-full blur-3xl -z-10 mx-auto w-3/4"></div>
      </div>
    </section>
  );
};

export default Hero;