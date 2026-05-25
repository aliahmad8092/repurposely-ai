"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

export default function FixSubscriptionButton() {
  const { user } = useAuth();
  const router = useRouter();
  const [fixing, setFixing] = useState(false);
  const [message, setMessage] = useState("");

  const handleFix = async () => {
    if (!user) {
      setMessage("❌ Please log in first");
      return;
    }

    setFixing(true);
    setMessage("⏳ Creating your subscription...");

    try {
      const response = await fetch(`/api/init-subscription?userId=${user.uid}`);
      const data = await response.json();

      if (data.success) {
        setMessage("✅ Success! Refreshing page...");
        setTimeout(() => {
          router.refresh();
          window.location.reload();
        }, 1000);
      } else {
        setMessage(`❌ Error: ${data.error}`);
      }
    } catch (error: any) {
      setMessage(`❌ Failed: ${error.message}`);
    } finally {
      setFixing(false);
    }
  };

  return (
    <div className="card bg-yellow-50 border-2 border-yellow-400">
      <div className="flex items-start gap-4">
        <div className="text-4xl">⚠️</div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-yellow-900 mb-2">
            Subscription Not Found
          </h3>
          <p className="text-sm text-yellow-800 mb-4">
            Your account is missing a subscription. Click the button below to
            create a trial subscription with 2 free credits.
          </p>
          <button
            onClick={handleFix}
            disabled={fixing}
            className="px-6 py-3 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {fixing ? "Creating..." : "Get 2 Free Trial Credits"}
          </button>
          {message && (
            <p className="mt-3 text-sm font-medium text-yellow-900">
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
