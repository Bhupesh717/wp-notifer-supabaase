import React from "react";

export default function NotificationHistory({ history, clearHistory }) {
    if (!history || history.length === 0) {
        return (
            <div className="mt-8 text-center text-gray-500">
                <p>No notification history available.</p>
            </div>
        );
    }

    return (
        <div className="mt-8 border-t pt-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Notification History</h2>
                <button
                    onClick={clearHistory}
                    className="text-sm text-red-500 hover:text-red-700 underline"
                >
                    Clear History
                </button>
            </div>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                {history.map((item, index) => (
                    <div key={index} className="bg-gray-50 p-3 rounded-lg border border-gray-200 shadow-sm">
                        <div className="flex justify-between items-start">
                            <h3 className="font-medium text-indigo-700 text-sm line-clamp-1" title={item.title}>
                                {item.title}
                            </h3>
                            <span className="text-xs text-gray-400 whitespace-nowrap ml-2">
                                {new Date(item.timestamp).toLocaleString("en-IN", {
                                    timeZone: "Asia/Kolkata",
                                    day: "numeric",
                                    month: "short",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.excerpt}</p>
                        {item.status && (
                            <div className="mt-2 flex items-center">
                                <span className={`text-xs px-2 py-0.5 rounded-full ${item.status === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                                    }`}>
                                    {item.status === "success" ? "Sent" : "Failed"}
                                </span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
