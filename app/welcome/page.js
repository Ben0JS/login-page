"use client";
import { useEffect, useState } from "react";

export default function WelcomePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.replace("/login");
      return;
    }
    setLoading(false);
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-indigo-500">
        <p className="text-xl text-white font-semibold">Loading...</p>
      </div>
    );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-indigo-500 p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 flex flex-col items-center w-80 sm:w-96">
        <h1 className="text-2xl font-bold text-violet-700 text-center">
          Welcome Sir! 
        </h1>
        <p className="mt-2 text-gray-500 text-center">
          You have successfully logged in.
        </p>
        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.replace("/login");
          }}
          className="mt-6 w-full py-3 bg-violet-600 text-white font-semibold rounded-xl shadow-lg hover:bg-violet-700 hover:shadow-xl transition-all"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
