"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Presentation, Eye, Check, X } from "lucide-react";
import clsx from "clsx";

export default function Act3_Storytelling({ onComplete }: { onComplete: () => void }) {
    const [mode, setMode] = useState<"bad" | "good">("bad");

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-12 text-center">

            <div className="space-y-4">
                <h2 className="text-3xl font-bold flex items-center justify-center gap-3">
                    <Presentation className="text-purple-500" />
                    Act 3: The Art of Storytelling
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                    Data analysis is useless if no one understands it. Your job is not effectively to do math, but to change minds.
                </p>
            </div>

            {/* The Comparison Stage */}
            <div className="w-full bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-800">
                <div className="flex border-b border-gray-200 dark:border-gray-700">
                    <button
                        onClick={() => setMode("bad")}
                        className={clsx(
                            "flex-1 py-4 font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-2 transition-colors",
                            mode === "bad" ? "bg-red-50 text-red-600" : "bg-gray-50 text-gray-400 hover:bg-gray-100"
                        )}
                    >
                        <X size={16} /> The Novice Way
                    </button>
                    <button
                        onClick={() => setMode("good")}
                        className={clsx(
                            "flex-1 py-4 font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-2 transition-colors",
                            mode === "good" ? "bg-emerald-50 text-emerald-600" : "bg-gray-50 text-gray-400 hover:bg-gray-100"
                        )}
                    >
                        <Check size={16} /> The Analyst Way
                    </button>
                </div>

                <div className="p-8 md:p-16 min-h-[400px] flex items-center justify-center relative bg-gray-50/50 dark:bg-black/20">
                    <AnimatePresence mode="wait">
                        {mode === "bad" ? (
                            <motion.div
                                key="bad"
                                initial={{ opacity: 0, rotate: -5, scale: 0.9 }}
                                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                exit={{ opacity: 0, rotate: 5, scale: 0.9 }}
                                className="w-full max-w-md bg-white p-6 shadow-md"
                            >
                                <div className="text-center font-serif text-2xl mb-4 font-bold text-comic-sans">My Awesome Sales Data!!!</div>
                                <div className="aspect-square rounded-full border-[20px] border-red-500 border-r-blue-500 border-b-green-500 border-l-yellow-500 relative flex items-center justify-center">
                                    <span className="text-xs">Too Many Colors</span>
                                </div>
                                <div className="mt-4 flex flex-wrap gap-2 text-xs justify-center">
                                    <span className="bg-red-500 text-white px-2">Q1: 25%</span>
                                    <span className="bg-blue-500 text-white px-2">Q2: 25%</span>
                                    <span className="bg-green-500 text-white px-2">Q3: 25%</span>
                                    <span className="bg-yellow-500 text-white px-2">Q4: 25%</span>
                                </div>
                                <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-2 py-1 rotate-12 shadow-lg">
                                    3D OPTION ENABLED
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="good"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="w-full max-w-lg"
                            >
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 text-left">Quarterly Revenue Growth</h3>
                                <p className="text-sm text-gray-500 mb-6 text-left">Consistent 15% growth maintained throughout FY2024 despite market volatility.</p>

                                <div className="space-y-4">
                                    {[
                                        { label: "Q1", val: 40, color: "bg-gray-300" },
                                        { label: "Q2", val: 55, color: "bg-gray-300" },
                                        { label: "Q3", val: 70, color: "bg-gray-300" },
                                        { label: "Q4", val: 95, color: "bg-indigo-600" }
                                    ].map((bar) => (
                                        <div key={bar.label} className="flex items-center gap-4">
                                            <span className="w-8 text-sm font-bold text-gray-400">{bar.label}</span>
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${bar.val}%` }}
                                                className={clsx("h-8 rounded-md", bar.color)}
                                            />
                                            <span className="text-sm font-bold">${bar.val}k</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 text-xs text-gray-400 text-left border-t pt-2">
                                    Source: Internal Sales Ledger (2024)
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Critique */}
            <div className="grid md:grid-cols-2 gap-8 text-left w-full max-w-3xl">
                <div>
                    <h4 className="font-bold mb-2 flex items-center gap-2 text-red-600">
                        <X size={18} /> What to Avoid
                    </h4>
                    <ul className="text-sm space-y-2 text-gray-600 dark:text-gray-400 list-disc list-inside">
                        <li>3D Pie Charts (Distorts proportion)</li>
                        <li>Too many colors (Distracting)</li>
                        <li>Missing context or titles</li>
                        <li>&quot;Chartjunk&quot; (Unnecessary grid lines)</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-2 flex items-center gap-2 text-emerald-600">
                        <Check size={18} /> What Works
                    </h4>
                    <ul className="text-sm space-y-2 text-gray-600 dark:text-gray-400 list-disc list-inside">
                        <li>Highlighting the key insight (Color focus)</li>
                        <li>Clear Titles & Subtitles</li>
                        <li>Clean, flat design</li>
                        <li>Direct labeling (avoid legends)</li>
                    </ul>
                </div>
            </div>

            {/* Finish */}
            <div className="pt-8">
                <button
                    onClick={onComplete}
                    className="px-10 py-4 bg-purple-600 text-white rounded-full font-bold hover:bg-purple-700 transition-transform hover:scale-105 shadow-xl flex items-center gap-3"
                >
                    <Eye size={20} />
                    Complete Course
                </button>
            </div>
        </div>
    );
}
