import React from "react";
import { motion } from "framer-motion";

const FullPageLoader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex justify-center items-center bg-black/60 backdrop-blur-sm">
        {/* inset-0 --> top-0, left-0, right-0, left-0 */}
      <motion.div
        className="w-12 h-12 border-4 border-gray-300 border-t-indigo-500 rounded-full"
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 1,
          ease: "linear",
        }}
      />
    </div>
  );
};

export default FullPageLoader;
