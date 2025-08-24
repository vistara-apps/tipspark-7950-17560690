
"use client";

import { motion } from "framer-motion";
import { Lock, Unlock, Gift, ExternalLink } from "lucide-react";
import type { RewardTier } from "../types";

interface RewardCardProps {
  reward: RewardTier;
  isUnlocked: boolean;
  userTipTotal: number;
  onClaimReward?: () => void;
  className?: string;
}

export function RewardCard({
  reward,
  isUnlocked,
  userTipTotal,
  onClaimReward,
  className = "",
}: RewardCardProps) {
  const progress = Math.min((userTipTotal / reward.threshold) * 100, 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card relative overflow-hidden ${
        isUnlocked ? "border-accent/30" : "border-white/10"
      } ${className}`}
    >
      {/* Background Gradient for Unlocked */}
      {isUnlocked && (
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-primary/5 pointer-events-none" />
      )}

      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div
              className={`p-2 rounded-lg ${
                isUnlocked ? "bg-accent/20" : "bg-surface"
              }`}
            >
              {isUnlocked ? (
                <Unlock className="w-5 h-5 text-accent" />
              ) : (
                <Lock className="w-5 h-5 text-text-secondary" />
              )}
            </div>
            <div>
              <h3
                className={`font-semibold ${
                  isUnlocked ? "text-text-primary" : "text-text-secondary"
                }`}
              >
                {reward.rewardName}
              </h3>
              <p className="text-caption text-text-secondary">
                Unlock at ${reward.threshold} total tips
              </p>
            </div>
          </div>
          {reward.rewardType === "content" && (
            <Gift className="w-5 h-5 text-accent" />
          )}
        </div>

        <p
          className={`text-sm mb-4 ${
            isUnlocked ? "text-text-primary" : "text-text-secondary"
          }`}
        >
          {reward.description}
        </p>

        {/* Progress Bar for Locked Rewards */}
        {!isUnlocked && (
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-caption">
              <span className="text-text-secondary">Progress</span>
              <span className="text-text-primary">
                ${userTipTotal.toFixed(2)} / ${reward.threshold.toFixed(2)}
              </span>
            </div>
            <div className="progress-bar h-2">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
          </div>
        )}

        {/* Action Button */}
        {isUnlocked ? (
          <motion.button
            onClick={onClaimReward}
            className="btn-accent w-full flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ExternalLink className="w-4 h-4" />
            <span>Access Reward</span>
          </motion.button>
        ) : (
          <div className="text-center py-3 text-caption text-text-secondary">
            ${(reward.threshold - userTipTotal).toFixed(2)} more to unlock
          </div>
        )}

        {/* Unlocked Badge */}
        {isUnlocked && (
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            className="absolute top-2 right-2 bg-accent text-white text-xs px-2 py-1 rounded-full font-medium"
          >
            UNLOCKED
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
