
"use client";

import { motion } from "framer-motion";
import { Heart, Gift, Zap } from "lucide-react";

interface FrameButtonProps {
  variant: "tip" | "claimReward";
  onClick: () => void;
  disabled?: boolean;
  amount?: number;
  className?: string;
}

export function FrameButton({
  variant,
  onClick,
  disabled = false,
  amount,
  className = "",
}: FrameButtonProps) {
  const getButtonConfig = () => {
    switch (variant) {
      case "tip":
        return {
          icon: <Zap className="w-4 h-4" />,
          text: amount ? `Tip $${amount}` : "Send Tip",
          className: "btn-accent",
        };
      case "claimReward":
        return {
          icon: <Gift className="w-4 h-4" />,
          text: "Claim Reward",
          className: "btn-primary",
        };
      default:
        return {
          icon: <Heart className="w-4 h-4" />,
          text: "Support",
          className: "btn-primary",
        };
    }
  };

  const config = getButtonConfig();

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`${config.className} flex items-center justify-center space-x-2 ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${className}`}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {config.icon}
      <span>{config.text}</span>
    </motion.button>
  );
}
