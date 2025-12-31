"use client";

import GenAIArchitecture from "@/components/GenAIArchitecture";
import { ArrowLeft, BookOpen, GraduationCap } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import InstructorSidebar from "@/components/InstructorSidebar";

export default function StackPage() {
    const [isInstructorMode, setIsInstructorMode] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black text-gray-900 dark:text-gray-100 p-6 md:p-12 relative overflow-hidden">
            {/* Instructor Sidebar */}
            <AnimatePresence>
                {isInstructorMode && (
                    <InstructorSidebar
                        actId={9}
                        title="Module 9: The Modern GenAI Stack"
                        onClose={() => setIsInstructorMode(false)}
                    />
                )}
            </AnimatePresence>

            <div className="max-w-5xl mx-auto space-y-12">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors mb-4 md:mb-0"
                        >
                            <ArrowLeft size={20} /> Back to Course
                        </Link>
                        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                            The Modern GenAI Stack
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 mt-2 max-w-2xl">
                            From silicon to safety. A comprehensive architectural blueprint.
                        </p>
                    </div>

                    {/* Instructor Toggle */}
                    <button
                        onClick={() => setIsInstructorMode(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 rounded-full font-bold text-sm hover:bg-yellow-200 transition-colors border border-yellow-200 dark:border-yellow-700/50"
                    >
                        <GraduationCap size={18} />
                        Instructor Mode
                    </button>
                </div>

                {/* The Architecture Component */}
                <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-800 p-6 md:p-12">
                    <GenAIArchitecture />
                </div>

                {/* Footer / Citation */}
                <div className="text-center text-gray-400 text-sm">
                    <p>Architecture updated for late 2024 / early 2025 Ecosystem.</p>
                </div>
            </div>
        </div>
    );
}
