
"use client";

import { motion } from "framer-motion";
import { User, Wallet, Target } from "lucide-react";
import type { Creator } from "../types";

interface CreatorProfileProps {
  creator: Creator;
  className?: string;
}

export function CreatorProfile({ creator, className = "" }: CreatorProfileProps) {
  const totalTips = creator.tipGoals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const activeGoals = creator.tipGoals.filter(goal => goal.isActive);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card ${className}`}
    >
      <div className="flex items-start space-x-4">
        <div className="relative">
          <img
            src={creator.profilePicUrl || "/default-avatar.png"}
            alt={creator.displayName}
            className="w-16 h-16 rounded-full border-2 border-accent/30"
          />
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
            <User className="w-3 h-3 text-white" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h2 className="text-heading truncate">{creator.displayName}</h2>
          <p className="text-caption text-text-secondary mb-3">
            @{creator.farcasterId}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-caption">
            <div className="flex items-center space-x-1">
              <Wallet className="w-4 h-4 text-accent" />
              <span className="text-text-secondary">Total Tips:</span>
              <span className="text-accent font-medium">${totalTips.toFixed(2)}</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <Target className="w-4 h-4 text-primary" />
              <span className="text-text-secondary">Active Goals:</span>
              <span className="text-primary font-medium">{activeGoals.length}</span>
            </div>
          </div>
        </div>
      </div>

      {creator.rewardTiers.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-caption text-text-secondary">
            🎁 {creator.rewardTiers.length} reward tier{creator.rewardTiers.length !== 1 ? 's' : ''} available
          </p>
        </div>
      )}
    </motion.div>
  );
}
