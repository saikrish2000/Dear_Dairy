import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { useAuthStore } from "../store/authStore";

export default function Auth() {
  const navigate = useNavigate();
  const { isSetup, setupPassword, unlock, error, clearError } = useAuthStore();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    if (!isSetup) {
      if (password !== confirm) {
        return;
      }
      await setupPassword(password);
      navigate("/bookshelf");
    } else {
      await unlock(password);
      if (!useAuthStore.getState().error) {
        navigate("/bookshelf");
      }
    }
  };

  return (
    <div className="min-h-screen bg-void flex items-center justify-center p-6 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-purple/5 rounded-full blur-[150px]" />
      </div>

      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
      >
        {/* Card */}
        <div className="glass-card p-8 md:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              className="text-4xl mb-4 inline-block"
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              {!isSetup ? "🔐" : "📖"}
            </motion.div>
            <h1 className="font-display text-2xl md:text-3xl text-purple-400 font-bold mb-2">
              {!isSetup ? "Create Your Vault" : "Welcome Back"}
            </h1>
            <p className="text-gray-500 text-sm">
              {!isSetup
                ? "Set a master password to protect your diary"
                : "Enter your password to unlock your diary"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] text-gray-600 uppercase tracking-widest mb-2 font-medium">
                Master Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearError();
                  }}
                  placeholder="••••••••"
                  className="w-full bg-white/[0.03] border border-white/[0.06] rounded-[14px] px-4 py-3 text-white placeholder-gray-700 focus:outline-none focus:border-purple/40 focus:ring-2 focus:ring-purple/15 transition-all text-sm"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-400 text-xs transition-colors"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {!isSetup && (
              <div>
                <label className="block text-[11px] text-gray-600 uppercase tracking-widest mb-2 font-medium">
                  Confirm Password
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/[0.03] border border-white/[0.06] rounded-[14px] px-4 py-3 text-white placeholder-gray-700 focus:outline-none focus:border-purple/40 focus:ring-2 focus:ring-purple/15 transition-all text-sm"
                />
                {password !== confirm && confirm && (
                  <p className="text-red-400/80 text-xs mt-2">
                    Passwords do not match
                  </p>
                )}
              </div>
            )}

            {error && (
              <motion.p
                className="text-red-400/90 text-sm text-center"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {error}
              </motion.p>
            )}

            <Button
              variant="primary"
              size="lg"
              type="submit"
              className="w-full text-base tracking-wide"
              disabled={!isSetup && password !== confirm}
            >
              {!isSetup ? "✦ Create Vault" : "✦ Unlock Vault"}
            </Button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-[11px] text-gray-700 mt-6">
          Your data never leaves your device. 🔒
        </p>
      </motion.div>
    </div>
  );
}
