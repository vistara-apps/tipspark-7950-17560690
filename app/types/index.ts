
export interface Creator {
  farcasterId: string;
  walletAddress: string;
  displayName: string;
  profilePicUrl: string;
  tipGoals: TipGoal[];
  rewardTiers: RewardTier[];
}

export interface Fan {
  farcasterId: string;
  walletAddress: string;
}

export interface Tip {
  tipId: string;
  creatorId: string;
  fanId: string;
  amount: number;
  currency: string;
  timestamp: Date;
  transactionHash: string;
  rewardClaimed: boolean;
  message?: string;
}

export interface Reward {
  rewardId: string;
  creatorId: string;
  tipThreshold: number;
  rewardType: 'content' | 'badge' | 'access';
  rewardContentUrl?: string;
  rewardName: string;
  description: string;
}

export interface TipGoal {
  goalId: string;
  targetAmount: number;
  currentAmount: number;
  title: string;
  description: string;
  isActive: boolean;
}

export interface RewardTier {
  tierId: string;
  threshold: number;
  rewardName: string;
  rewardType: 'content' | 'badge' | 'access';
  contentUrl?: string;
  description: string;
}
