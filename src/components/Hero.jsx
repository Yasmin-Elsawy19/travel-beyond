import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      className="relative h-screen bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1572252009286-268acec5ca0a')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative max-w-7xl mx-auto px-6 text-white">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="uppercase tracking-[0.3em] text-cyan-400 mb-4"
        >
          Discover Egypt
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Explore Egypt
          <br />
          Beyond The Guidebooks
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 0.4,
          }}
          className="mt-6 max-w-xl text-lg text-slate-200"
        >
          Discover hidden gems, local experiences,
          and unforgettable journeys across the
          most breathtaking destinations in Egypt.
        </motion.p>
       
       <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.8,
    delay: 0.6,
  }}
  className="flex gap-4 mt-8"
>
  <Link
    to="/destinations"
    className="px-7 py-3 bg-cyan-500 rounded-full hover:bg-cyan-600 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
  >
    Start Exploring
  </Link>

  <Link
    to="/map"
    className="px-7 py-3 border border-white rounded-full hover:bg-white hover:text-slate-950 transition-all duration-300 cursor-pointer"
  >
    View Map
  </Link>
</motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 1,
          }}
          className="mt-16 flex gap-10"
        >
          <div>
            <h3 className="text-3xl font-bold">
              12+
            </h3>
            <p className="text-slate-300">
              Destinations
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">
              4.8★
            </h3>
            <p className="text-slate-300">
              Average Rating
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">
              100%
            </h3>
            <p className="text-slate-300">
              Adventure
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;