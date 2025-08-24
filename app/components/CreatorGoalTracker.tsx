
"use client";

import { motion } from "framer-motion";
import { Target, Trophy, Star } from "lucide-react";
import type { TipGoal } from "../types";

interface CreatorGoalTrackerProps {
  goal: TipGoal;
  className?: string;
}

export function CreatorGoalTracker({ goal, className = "" }: CreatorGoalTrackerProps) {
  const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  const isComplete = goal.currentAmount >= goal.targetAmount;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card ${className}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {isComplete ? (
            <div className="p-2 bg-accent/20 rounded-lg">
              <Trophy className="w-5 h-5 text-accent" />
            </div>
          ) : (
            <div className="p-2 bg-primary/20 rounded-lg">
              <Target className="w-5 h-5 text-primary" />
            </div>
          )}
          <div>
            <h3 className="font-semibold text-text-primary">{goal.title}</h3>
            <p className="text-caption text-text-secondary">{goal.description}</p>
          </div>
        </div>
        {isComplete && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-accent"
          >
            <Star className="w-6 h-6 fill-current" />
          </motion.div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Progress</span>
          <span className="text-text-primary font-medium">
            ${goal.currentAmount.toFixed(2)} / ${goal.targetAmount.toFixed(2)}
          </span>
        </div>

        <div className="progress-bar h-3">
          <motion.div
            className={`progress-fill ${isComplete ? "animate-pulse-glow" : ""}`}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>

        <div className="flex justify-between text-caption">
          <span className="text-text-secondary">{progress.toFixed(1)}% complete</span>
          {isComplete ? (
            <span className="text-accent font-medium">Goal Reached! 🎉</span>
          ) : (
            <span className="text-text-secondary">
              ${(goal.targetAmount - goal.currentAmount).toFixed(2)} remaining
            </span>
          )}
        </div>
      </div>

      {isComplete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 p-3 bg-accent/10 rounded-md border border-accent/20"
        >
          <p className="text-caption text-accent text-center">
            This goal has been completed! Thank you for your support! 🚀
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}

interface MilestoneBadgeProps {
  milestone: number;
  achieved: boolean;
  className?: string;
}

export function MilestoneBadge({ milestone, achieved, className = "" }: MilestoneBadgeProps) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className={`inline-flex items-center space-x-2 px-3 py-2 rounded-full text-sm font-medium ${
        achieved
          ? "bg-accent/20 text-accent border border-accent/30"
          : "bg-surface text-text-secondary border border-white/10"
      } ${className}`}
    >
      <Star className={`w-4 h-4 ${achieved ? "fill-current" : ""}`} />
      <span>${milestone} Supporter</span>
    </motion.div>
  );
}
