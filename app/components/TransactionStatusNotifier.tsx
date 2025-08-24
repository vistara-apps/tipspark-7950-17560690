
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Loader2, AlertCircle } from "lucide-react";

interface TransactionStatusNotifierProps {
  status: "pending" | "success" | "error" | null;
  message?: string;
  txHash?: string;
  onClose?: () => void;
}

export function TransactionStatusNotifier({
  status,
  message,
  txHash,
  onClose,
}: TransactionStatusNotifierProps) {
  if (!status) return null;

  const getStatusConfig = () => {
    switch (status) {
      case "pending":
        return {
          icon: <Loader2 className="w-5 h-5 animate-spin" />,
          title: "Transaction Pending",
          description: message || "Your tip is being processed...",
          bgColor: "bg-primary/20",
          borderColor: "border-primary/30",
          textColor: "text-primary",
        };
      case "success":
        return {
          icon: <CheckCircle className="w-5 h-5" />,
          title: "Tip Sent Successfully!",
          description: message || "Your tip has been sent to the creator.",
          bgColor: "bg-green-500/20",
          borderColor: "border-green-500/30",
          textColor: "text-green-400",
        };
      case "error":
        return {
          icon: <XCircle className="w-5 h-5" />,
          title: "Transaction Failed",
          description: message || "There was an error processing your tip.",
          bgColor: "bg-red-500/20",
          borderColor: "border-red-500/30",
          textColor: "text-red-400",
        };
      default:
        return {
          icon: <AlertCircle className="w-5 h-5" />,
          title: "Unknown Status",
          description: "Transaction status unknown",
          bgColor: "bg-yellow-500/20",
          borderColor: "border-yellow-500/30",
          textColor: "text-yellow-400",
        };
    }
  };

  const config = getStatusConfig();

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.9 }}
        className={`fixed bottom-4 left-4 right-4 max-w-md mx-auto p-4 rounded-lg border ${config.bgColor} ${config.borderColor} backdrop-blur-sm z-50`}
      >
        <div className="flex items-start space-x-3">
          <div className={config.textColor}>{config.icon}</div>
          <div className="flex-1 min-w-0">
            <h4 className={`font-semibold ${config.textColor}`}>
              {config.title}
            </h4>
            <p className="text-sm text-text-secondary mt-1">
              {config.description}
            </p>
            {txHash && (
              <a
                href={`https://basescan.org/tx/${txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-accent hover:text-accent/80 underline mt-2 inline-block"
              >
                View on BaseScan
              </a>
            )}
          </div>
          {onClose && status !== "pending" && (
            <button
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              <XCircle className="w-4 h-4" />
            </button>
          )}
        </div>

        {status === "success" && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-center"
          >
            <div className="text-2xl">🎉</div>
            <p className="text-caption text-accent">
              Thank you for supporting this creator!
            </p>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
