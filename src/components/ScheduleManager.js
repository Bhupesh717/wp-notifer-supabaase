import React, { useEffect, useState } from "react";
import NotificationHistory from "./NotificationHistory";

export default function ScheduleManager() {
  const [time, setTime] = useState("10:00");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [history, setHistory] = useState([]);

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem("notification_history");
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Fetch existing schedule time (Note: This is from /tmp and may reset on deploy)
  useEffect(() => {
    fetch("/.netlify/functions/updateSchedule")
      .then((res) => res.json())
      .then((data) => setTime(data.scheduleTime || "10:00"))
      .catch(() => setTime("10:00"));
  }, []);

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to clear the history?")) {
      setHistory([]);
      localStorage.removeItem("notification_history");
    }
  };

  // Save new schedule time
  const saveSchedule = async () => {
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/.netlify/functions/updateSchedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ time }),
      });
      const data = await res.json();
      setMessage(`✅ ${data.message}`);
    } catch (err) {
      setMessage("❌ Failed to save schedule.");
    } finally {
      setLoading(false);
    }
  };

  // Manually send notification
  const sendNow = async () => {
    setSending(true);
    setMessage("");

    try {
      const res = await fetch("/.netlify/functions/sendNotification");
      const data = await res.json();

      if (data.success) {
        setMessage(`✅ Notification sent: ${data.post?.title}`);

        // Add to history
        const newEntry = {
          title: data.post?.title || "Untitled",
          url: data.post?.url,
          timestamp: new Date().toISOString(),
          status: "success",
          excerpt: "Manual trigger"
        };

        const updatedHistory = [newEntry, ...history];
        setHistory(updatedHistory);
        localStorage.setItem("notification_history", JSON.stringify(updatedHistory));
      } else {
        throw new Error(data.error || "Unknown error");
      }
    } catch (err) {
      setMessage("❌ Failed to send notification.");
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Manual Trigger</h2>
        <p className="text-gray-500 text-sm mb-3">
          Send a random post notification immediately.
        </p>
        <button
          onClick={sendNow}
          disabled={sending}
          className={`w-full py-3 rounded-lg text-white font-semibold transition-all ${sending
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700"
            }`}
        >
          {sending ? "Sending..." : "Send Notification Now 🚀"}
        </button>
      </div>

      <div className="border-t pt-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Schedule Settings
        </h2>
        <p className="text-gray-500 text-sm mb-4">
          Current Time: <strong>{time}</strong> IST
        </p>
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
          <p className="text-xs text-yellow-700">
            Note: The default schedule is set to <strong>10:00 AM IST</strong>.
            Changing the time here currently only updates the temporary setting and may not persist across deployments without a database.
          </p>
        </div>

        <label className="block mb-4">
          <span className="text-gray-700">Choose new schedule time (IST):</span>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="mt-2 w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </label>

        <button
          onClick={saveSchedule}
          disabled={loading}
          className={`w-full py-3 rounded-lg text-white font-semibold transition-all ${loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
            }`}
        >
          {loading ? "Saving..." : "Save Schedule ⏰"}
        </button>
      </div>

      {message && (
        <div
          className={`mt-6 p-3 rounded-lg text-center font-medium ${message.startsWith("✅")
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
            }`}
        >
          {message}
        </div>
      )}

      <NotificationHistory history={history} clearHistory={clearHistory} />
    </div>
  );
}
