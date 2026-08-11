import React from "react";
import { motion } from "framer-motion";

const Loader = ({ size = "md", fullScreen = false }) => {
  const sizeMap = { sm: "w-5 h-5", md: "w-10 h-10", lg: "w-16 h-16" };

  const spinner = (
    <motion.div
      className={`${sizeMap[size]} rounded-full border-4 border-vault-border border-t-vault-primary border-r-vault-secondary`}
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
    />
  );

  if (fullScreen) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        {spinner}
        <p className="text-vault-muted text-sm font-mono animate-pulse">Loading Knowledge Vault...</p>
      </div>
    );
  }

  return <div className="flex items-center justify-center p-6">{spinner}</div>;
};

export default Loader;
