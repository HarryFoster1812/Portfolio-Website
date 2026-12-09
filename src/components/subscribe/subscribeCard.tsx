"use client";

import { motion } from "framer-motion";
import React, { useState } from "react";
import { useTheme } from "@/providers/ThemeContext";

// API response type
interface ApiResponse {
  message: string;
}

export const SubscribeCard: React.FC = () => {
  const { colors } = useTheme();
  const [email, setEmail] = useState<string>("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState<string>("");

  const handleSubmit = async () => {
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data: ApiResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Subscription failed");
      }

      setStatus("success");
      setMessage(data.message);
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage((error as Error).message || "An error occurred");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{
        scale: 1.03,
        boxShadow: "0 15px 40px rgba(0, 171, 228, 0.35)",
      }}
      className="border p-8 md:p-12 rounded-2xl flex flex-col items-center gap-6 max-w-md w-full mx-4"
      style={{
        backgroundColor: colors.background,
        borderColor: "color-mix(in srgb, var(--card) 60%, var(--muted-text))",
      }}
    >
      <h2 className="text-3xl md:text-4xl font-extrabold text-foreground text-center">
        Never Miss a Post
      </h2>
      <p className="text-muted text-center text-sm md:text-base">
        Subscribe to get the latest deep dives directly to your inbox.
      </p>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-3 rounded-lg text-foreground placeholder-muted border focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-[var(--primary)] transition-all duration-200"
        style={{
          backgroundColor: colors.card,
          borderColor: "color-mix(in srgb, var(--card) 60%, var(--muted-text))",
        }}
        placeholder="you@example.com"
        disabled={status === "loading"}
      />
      <motion.button
        onClick={handleSubmit}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-full py-3 bg-gradient-to-r from-primary-400 via-primary-300 to-primary-600 font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
        style={{ color: colors.background }}
        disabled={status === "loading"}
      >
        {status === "loading" ? "Subscribing..." : "Subscribe"}
      </motion.button>
      {message && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`text-center text-sm mt-2 ${
            status === "success" ? "text-green-400" : "text-red-400"
          }`}
        >
          {message}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SubscribeCard;
