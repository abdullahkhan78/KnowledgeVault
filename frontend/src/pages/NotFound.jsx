import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHome } from "react-icons/fi";

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
        <p className="text-8xl font-mono font-extrabold bg-gradient-to-r from-vault-primary to-vault-secondary bg-clip-text text-transparent">
          404
        </p>
        <h1 className="text-2xl font-bold text-white mt-4">Page Not Found</h1>
        <p className="text-vault-muted mt-2 max-w-md">
          The page you're looking for doesn't exist in the Vault, or may have been moved.
        </p>
        <Link to="/" className="btn-primary inline-flex items-center gap-2 mt-8">
          <FiHome size={16} /> Back to Home
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
