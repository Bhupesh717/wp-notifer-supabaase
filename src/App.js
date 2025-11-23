import React from "react";
import ScheduleManager from "./components/ScheduleManager";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center mb-6 text-indigo-600">
          Push Notification Dashboard
        </h1>
        <ScheduleManager />
      </div>
      <footer className="mt-6 text-gray-400 text-sm">
        Powered by WordPress + OneSignal + Netlify 💡
      </footer>
    </div>
  );
}
