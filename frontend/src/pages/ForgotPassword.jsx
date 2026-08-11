import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiMail, FiSend, FiCheckCircle } from "react-icons/fi";
import authApi from "../api/authApi";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Enter a valid email address");
      return;
    }

    setLoading(true);
    try {
      const { data } = await authApi.forgotPassword(email);
      toast.success(data.message);
      setSent(true);
    } catch (err) {
      // handled globally
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-card p-8"
      >
        {!sent ? (
          <>
            <div className="text-center mb-8">
              <div className="text-4xl mb-2">🔑</div>
              <h1 className="text-2xl font-bold text-white">Forgot Password?</h1>
              <p className="text-vault-muted text-sm mt-1">
                Enter your email and we'll send you a reset link
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="label">Email Address</label>
                <div className="relative">
                  <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-vault-muted" size={18} />
                  <input
                    type="email"
                    className="input-field pl-11"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
                {loading ? "Sending..." : <>Send Reset Link <FiSend size={16} /></>}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <FiCheckCircle className="mx-auto text-vault-success" size={48} />
            <h1 className="text-xl font-bold text-white mt-4">Check Your Inbox</h1>
            <p className="text-vault-muted text-sm mt-2">
              If an account exists for <span className="text-white">{email}</span>, a reset link has been sent.
            </p>
          </div>
        )}

        <p className="text-center text-sm text-vault-muted mt-6">
          Remembered your password?{" "}
          <Link to="/login" className="text-vault-primary hover:underline font-medium">
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
