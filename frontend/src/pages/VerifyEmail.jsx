import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCheckCircle, FiXCircle, FiLoader } from "react-icons/fi";
import authApi from "../api/authApi";

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("verifying"); // verifying | success | error
  const [message, setMessage] = useState("");

  useEffect(() => {
    const verify = async () => {
      try {
        const { data } = await authApi.verifyEmail(token);
        setStatus("success");
        setMessage(data.message);
      } catch (err) {
        setStatus("error");
        setMessage(err?.response?.data?.message || "Verification failed. The link may have expired.");
      }
    };
    verify();
  }, [token]);

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass-card p-10 text-center"
      >
        {status === "verifying" && (
          <>
            <FiLoader className="mx-auto text-vault-primary animate-spin-slow" size={48} />
            <h1 className="text-xl font-bold text-white mt-4">Verifying your email...</h1>
            <p className="text-vault-muted text-sm mt-2">Please wait a moment</p>
          </>
        )}

        {status === "success" && (
          <>
            <FiCheckCircle className="mx-auto text-vault-success" size={48} />
            <h1 className="text-xl font-bold text-white mt-4">Email Verified!</h1>
            <p className="text-vault-muted text-sm mt-2">{message}</p>
            <Link to="/login" className="btn-primary inline-block mt-6">
              Go to Login
            </Link>
          </>
        )}

        {status === "error" && (
          <>
            <FiXCircle className="mx-auto text-vault-danger" size={48} />
            <h1 className="text-xl font-bold text-white mt-4">Verification Failed</h1>
            <p className="text-vault-muted text-sm mt-2">{message}</p>
            <Link to="/login" className="btn-secondary inline-block mt-6">
              Back to Login
            </Link>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default VerifyEmail;
