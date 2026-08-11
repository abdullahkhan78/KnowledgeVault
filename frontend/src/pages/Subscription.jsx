import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiCheck, FiZap, FiStar } from "react-icons/fi";
import userApi from "../api/userApi";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/common/Loader";

const PLANS = [
  {
    key: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    icon: FiCheck,
    features: ["5 downloads / month", "Access to free books", "Basic recommendations", "Reading history & bookmarks"],
  },
  {
    key: "premium",
    name: "Premium",
    price: "$9.99",
    period: "/ month",
    icon: FiStar,
    highlighted: true,
    features: [
      "Unlimited downloads",
      "Access to premium books",
      "AI-powered smart recommendations",
      "Priority support",
      "Early access to new releases",
    ],
  },
];

const Subscription = () => {
  const { refreshUser } = useAuth();
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  const loadStatus = async () => {
    setLoading(true);
    try {
      const { data } = await userApi.getSubscriptionStatus();
      setSubscription(data.subscription);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  const handleUpgrade = async () => {
    setProcessing(true);
    try {
      const { data } = await userApi.upgradePlan();
      toast.success(data.message);
      await loadStatus();
      await refreshUser();
    } catch (err) {
      // handled globally
    } finally {
      setProcessing(false);
    }
  };

  const handleCancel = async () => {
    setProcessing(true);
    try {
      const { data } = await userApi.cancelPlan();
      toast.success(data.message);
      await loadStatus();
      await refreshUser();
    } catch (err) {
      // handled globally
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-white">Choose Your Plan</h1>
        <p className="text-vault-muted mt-2">Unlock unlimited access to the entire Knowledge Vault library</p>

        {subscription && (
          <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-vault-surface border border-vault-border text-sm">
            <span className="text-vault-muted">Current plan:</span>
            <span className="text-vault-primary font-semibold capitalize">{subscription.plan}</span>
            <span className="text-vault-muted">
              • {subscription.downloadsUsed}/{subscription.downloadLimit} downloads used
            </span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {PLANS.map((plan, i) => {
          const isCurrent = subscription?.plan === plan.key;
          return (
            <motion.div
              key={plan.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-8 relative ${plan.highlighted ? "border-vault-primary/60 shadow-glow" : ""}`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 badge bg-gradient-to-r from-vault-primary to-vault-secondary text-white">
                  Most Popular
                </span>
              )}

              <plan.icon className={plan.highlighted ? "text-vault-primary" : "text-vault-muted"} size={28} />
              <h3 className="text-xl font-bold text-white mt-3">{plan.name}</h3>
              <div className="flex items-end gap-1 mt-2">
                <span className="text-3xl font-extrabold text-white">{plan.price}</span>
                <span className="text-vault-muted text-sm mb-1">{plan.period}</span>
              </div>

              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-vault-muted">
                    <FiCheck className="text-vault-success shrink-0" size={16} /> {f}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                {isCurrent ? (
                  plan.key === "premium" ? (
                    <button onClick={handleCancel} disabled={processing} className="btn-secondary w-full">
                      {processing ? "Processing..." : "Cancel Subscription"}
                    </button>
                  ) : (
                    <button disabled className="btn-secondary w-full opacity-50 cursor-not-allowed">
                      Current Plan
                    </button>
                  )
                ) : plan.key === "premium" ? (
                  <button onClick={handleUpgrade} disabled={processing} className="btn-primary w-full flex items-center justify-center gap-2">
                    <FiZap size={16} /> {processing ? "Upgrading..." : "Upgrade Now"}
                  </button>
                ) : (
                  <button onClick={handleCancel} disabled={processing} className="btn-secondary w-full">
                    Downgrade to Free
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <p className="text-center text-vault-muted text-xs mt-8">
        This is a demo subscription flow — no real payment is processed.
      </p>
    </div>
  );
};

export default Subscription;
