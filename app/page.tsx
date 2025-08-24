
"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useMemo, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Zap, Star, Gift, Plus } from "lucide-react";

import { TipInput } from "./components/TipInput";
import { CreatorGoalTracker } from "./components/CreatorGoalTracker";
import { RewardCard } from "./components/RewardCard";
import { TransactionStatusNotifier } from "./components/TransactionStatusNotifier";
import { FrameButton } from "./components/FrameButton";
import { CreatorProfile } from "./components/CreatorProfile";

import type { Creator, TipGoal, RewardTier, Tip } from "./types";

// Mock data for demonstration
const mockCreator: Creator = {
  farcasterId: "tipspark-creator",
  walletAddress: "0x742d35Cc6491C0532A9fcCf1633db3e48B5ceAA7",
  displayName: "Sarah Chen",
  profilePicUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b6e3?w=150&h=150&fit=crop&crop=face",
  tipGoals: [
    {
      goalId: "goal-1",
      targetAmount: 100,
      currentAmount: 67.50,
      title: "New Art Supplies",
      description: "Help me get professional drawing tablets and software",
      isActive: true,
    },
    {
      goalId: "goal-2",
      targetAmount: 500,
      currentAmount: 250,
      title: "Art Workshop",
      description: "Fund my attendance at a digital art masterclass",
      isActive: true,
    },
  ],
  rewardTiers: [
    {
      tierId: "tier-1",
      threshold: 10,
      rewardName: "Supporter Badge",
      rewardType: "badge",
      description: "Get a special supporter badge on your profile",
    },
    {
      tierId: "tier-2",
      threshold: 25,
      rewardName: "Behind the Scenes",
      rewardType: "content",
      contentUrl: "ipfs://QmExampleHash1",
      description: "Access to exclusive behind-the-scenes content and process videos",
    },
    {
      tierId: "tier-3",
      threshold: 50,
      rewardName: "Private Discord",
      rewardType: "access",
      description: "Join our private Discord community for supporters",
    },
    {
      tierId: "tier-4",
      threshold: 100,
      rewardName: "Custom Art Piece",
      rewardType: "content",
      contentUrl: "ipfs://QmExampleHash2",
      description: "Get a custom digital art piece created just for you",
    },
  ],
};

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<"tip" | "goals" | "rewards">("tip");
  const [transactionStatus, setTransactionStatus] = useState<"pending" | "success" | "error" | null>(null);
  const [txHash, setTxHash] = useState<string>("");
  const [userTipTotal, setUserTipTotal] = useState(15); // Mock user's total tips to this creator

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  const handleTipSubmit = useCallback(async (amount: number, message?: string) => {
    setTransactionStatus("pending");
    
    try {
      // Simulate transaction processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock transaction hash
      const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`;
      setTxHash(mockTxHash);
      
      // Update user's tip total
      setUserTipTotal(prev => prev + amount);
      
      // Update creator's goals (mock)
      // In real app, this would be handled by the backend
      
      setTransactionStatus("success");
      
      // Auto-clear success message after 5 seconds
      setTimeout(() => {
        setTransactionStatus(null);
      }, 5000);
      
    } catch (error) {
      console.error("Tip failed:", error);
      setTransactionStatus("error");
    }
  }, []);

  const handleRewardClaim = useCallback((reward: RewardTier) => {
    if (reward.contentUrl) {
      openUrl(reward.contentUrl);
    } else {
      // Handle other reward types (badges, access)
      alert(`${reward.rewardName} claimed!`);
    }
  }, [openUrl]);

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <motion.button
          onClick={handleAddFrame}
          className="flex items-center space-x-2 text-accent hover:text-accent/80 transition-colors p-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus className="w-4 h-4" />
          <span className="text-sm font-medium">Save</span>
        </motion.button>
      );
    }

    if (frameAdded) {
      return (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="flex items-center space-x-1 text-sm font-medium text-green-400"
        >
          <Star className="w-4 h-4 fill-current" />
          <span>Saved</span>
        </motion.div>
      );
    }

    return null;
  }, [context, frameAdded, handleAddFrame]);

  const unlockedRewards = mockCreator.rewardTiers.filter(
    reward => userTipTotal >= reward.threshold
  );

  return (
    <div className="flex flex-col min-h-screen font-sans text-text-primary bg-bg">
      <div className="w-full max-w-xl mx-auto px-4 py-3">
        {/* Header */}
        <header className="flex justify-between items-center mb-6 h-11">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Zap className="w-6 h-6 text-accent" />
              <h1 className="text-xl font-bold">TipSpark</h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Wallet className="z-10">
              <ConnectWallet>
                <Name className="text-inherit" />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                  <EthBalance />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
            {saveFrameButton}
          </div>
        </header>

        {/* Creator Profile */}
        <CreatorProfile creator={mockCreator} className="mb-6" />

        {/* Navigation Tabs */}
        <div className="flex space-x-1 mb-6 p-1 bg-surface rounded-lg">
          {[
            { id: "tip", label: "Send Tip", icon: Zap },
            { id: "goals", label: "Goals", icon: Star },
            { id: "rewards", label: "Rewards", icon: Gift },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as any)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-md text-sm font-medium transition-all duration-base ${
                activeTab === id
                  ? "bg-primary text-white shadow-md"
                  : "text-text-secondary hover:text-text-primary hover:bg-white/5"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Main Content */}
        <main className="flex-1">
          {activeTab === "tip" && (
            <motion.div
              key="tip"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <TipInput
                onTipSubmit={handleTipSubmit}
                isLoading={transactionStatus === "pending"}
              />
            </motion.div>
          )}

          {activeTab === "goals" && (
            <motion.div
              key="goals"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {mockCreator.tipGoals
                .filter(goal => goal.isActive)
                .map((goal, index) => (
                  <motion.div
                    key={goal.goalId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <CreatorGoalTracker goal={goal} />
                  </motion.div>
                ))}
            </motion.div>
          )}

          {activeTab === "rewards" && (
            <motion.div
              key="rewards"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="card">
                <h3 className="text-heading mb-2">Your Progress</h3>
                <p className="text-caption text-text-secondary mb-4">
                  You've tipped ${userTipTotal.toFixed(2)} total • {unlockedRewards.length} rewards unlocked
                </p>
                <div className="progress-bar h-2">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${Math.min((userTipTotal / 100) * 100, 100)}%` }}
                  />
                </div>
              </div>

              {mockCreator.rewardTiers.map((reward, index) => (
                <motion.div
                  key={reward.tierId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <RewardCard
                    reward={reward}
                    isUnlocked={userTipTotal >= reward.threshold}
                    userTipTotal={userTipTotal}
                    onClaimReward={() => handleRewardClaim(reward)}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </main>

        {/* Footer */}
        <footer className="mt-8 pt-4 flex justify-center">
          <button
            className="text-text-secondary hover:text-accent text-xs transition-colors"
            onClick={() => openUrl("https://base.org/builders/minikit")}
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>

      {/* Transaction Status Notifier */}
      <TransactionStatusNotifier
        status={transactionStatus}
        txHash={txHash}
        onClose={() => setTransactionStatus(null)}
      />
    </div>
  );
}
