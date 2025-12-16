import React, { useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { customAlert } from "@/utils/notification";

interface ApplyModalProps {
  isVisible: boolean;
  taskBudget: number;
  onClose: () => void;
  onSubmit: (bidAmount: number, message: string) => void;
  loading: boolean;
}

const ApplyModal: React.FC<ApplyModalProps> = ({
  isVisible,
  taskBudget,
  onClose,
  onSubmit,
  loading,
}) => {
  const { t } = useTranslation();
  const [bidAmount, setBidAmount] = useState<string>(taskBudget.toString());
  const [message, setMessage] = useState("");

  if (!isVisible) return null;

  const handleSubmit = () => {
    const parsedBid = parseFloat(bidAmount);

    if (isNaN(parsedBid) || parsedBid <= 0) {
      customAlert(
        t("error") || "Error",
        t("apply_error_valid_bid") || "Please enter a valid bid amount."
      );
      return;
    }
    if (message.trim().length < 10) {
      customAlert(
        t("error") || "Error",
        t("apply_error_message_min") ||
          "Message must be at least 10 characters long."
      );
      return;
    }

    onSubmit(parsedBid, message);
  };

  const content = (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 animate-in fade-in zoom-in-95 duration-200">
        <h2 className="text-xl font-bold text-[#012333] text-center mb-1">
          {t("apply_modal_title") || "Apply for Task"}
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          {t("apply_modal_subtitle") || "Enter your bid and message"}
        </p>

        <div className="mb-4">
          <label className="block text-sm font-medium text-[#012333] mb-1">
            {t("apply_label_bid") || "Your Bid (USD)"}
          </label>
          <input
            type="number"
            className="w-full border border-gray-300 text-black rounded-lg p-3 text-sm focus:ring-[#50FFA1] focus:border-[#50FFA1]"
            onChange={(e) => setBidAmount(e.target.value)}
            value={bidAmount}
            placeholder={String(taskBudget)}
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-[#012333] mb-1">
            {t("apply_label_message") || "Message"}
          </label>
          <textarea
            className="w-full border border-gray-300 text-black rounded-lg p-3 text-sm focus:ring-[#50FFA1] focus:border-[#50FFA1] resize-none h-24"
            onChange={(e) => setMessage(e.target.value)}
            value={message}
            placeholder={
              t("apply_placeholder_message") || "Why are you a good fit..."
            }
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 py-3 rounded-lg font-bold bg-gray-200 text-[#012333] hover:bg-gray-300 transition"
          >
            {t("action_cancel") || "Cancel"}
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 py-3 rounded-lg font-bold bg-[#50FFA1] text-[#012333] hover:bg-[#40ee90] transition disabled:opacity-50"
          >
            {loading
              ? t("action_submitting") || "Submitting..."
              : t("action_submit_application") || "Submit Application"}
          </button>
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined"
    ? createPortal(content, document.body)
    : null;
};

export default ApplyModal;
