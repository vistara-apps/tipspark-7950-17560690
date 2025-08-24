
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { DollarSign, MessageCircle, Send } from "lucide-react";

interface TipInputProps {
  onTipSubmit: (amount: number, message?: string) => void;
  isLoading?: boolean;
}

const PRESET_AMOUNTS = [1, 5, 10, 25, 50];

export function TipInput({ onTipSubmit, isLoading = false }: TipInputProps) {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue > 0) {
      setSelectedAmount(numValue);
    } else {
      setSelectedAmount(null);
    }
    setCustomAmount(value);
  };

  const handleSubmit = () => {
    if (selectedAmount && selectedAmount > 0) {
      onTipSubmit(selectedAmount, message || undefined);
    }
  };

  const finalAmount = selectedAmount || 0;
  const canSubmit = finalAmount > 0 && !isLoading;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card space-y-6"
    >
      <div className="text-center">
        <h3 className="text-heading mb-2">Send a Tip</h3>
        <p className="text-caption text-text-secondary">
          Support this creator with USDC on Base
        </p>
      </div>

      {/* Preset Amounts */}
      <div>
        <label className="block text-sm font-medium mb-3">Select Amount (USDC)</label>
        <div className="grid grid-cols-3 gap-2">
          {PRESET_AMOUNTS.map((amount) => (
            <button
              key={amount}
              onClick={() => handleAmountSelect(amount)}
              className={`tip-amount-btn ${
                selectedAmount === amount && !customAmount ? "selected" : ""
              }`}
            >
              ${amount}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Amount */}
      <div>
        <label className="block text-sm font-medium mb-2">Custom Amount</label>
        <div className="relative">
          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="number"
            value={customAmount}
            onChange={(e) => handleCustomAmountChange(e.target.value)}
            placeholder="Enter amount"
            className="input-field pl-10 w-full"
            min="0.01"
            step="0.01"
          />
        </div>
      </div>

      {/* Message Toggle */}
      <div>
        <button
          onClick={() => setShowMessage(!showMessage)}
          className="flex items-center space-x-2 text-accent hover:text-accent/80 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="text-sm">
            {showMessage ? "Hide message" : "Add a message"}
          </span>
        </button>
      </div>

      {/* Message Input */}
      {showMessage && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Say something nice..."
            className="input-field w-full h-20 resize-none"
            maxLength={280}
          />
          <div className="text-right text-caption text-text-secondary mt-1">
            {message.length}/280
          </div>
        </motion.div>
      )}

      {/* Submit Button */}
      <motion.button
        onClick={handleSubmit}
        disabled={!canSubmit}
        className={`btn-accent w-full flex items-center justify-center space-x-2 ${
          !canSubmit ? "opacity-50 cursor-not-allowed" : ""
        }`}
        whileHover={canSubmit ? { scale: 1.02 } : {}}
        whileTap={canSubmit ? { scale: 0.98 } : {}}
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Send ${finalAmount.toFixed(2)} USDC</span>
          </>
        )}
      </motion.button>
    </motion.div>
  );
}
