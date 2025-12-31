"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, RefreshCw, Presentation, BookOpen } from "lucide-react";
import clsx from "clsx";
import InstructorSidebar from "./InstructorSidebar";

// Placeholder components for Acts (will be implemented individually)
import Act0_Orientation from "./acts/Act0_Orientation";
import Act1_MachineLearning from "./acts/Act1_MachineLearning";
import Act2_NeuralNetworks from "./acts/Act2_NeuralNetworks";
import Act3_DeepLearning from "./acts/Act3_DeepLearning";
import Act4_ReinforcementLearning from "./acts/Act4_ReinforcementLearning";
import Act5_GenAI from "./acts/Act5_GenAI";
import Act6_Multimodality from "./acts/Act6_Multimodality";
import Act7_Agents from "./acts/Act7_Agents";
import Act8_Safety from "./acts/Act8_Safety";

const Acts = [
    {
        id: 0,
        title: "Act 0: Orientation",
        component: (props: any) => <Act0_Orientation onComplete={props.next} />
    },
    {
        id: 1,
        title: "Act 1: Machine Learning",
        component: (props: any) => <Act1_MachineLearning onComplete={props.next} />
    },
    {
        id: 2,
        title: "Act 2: Neural Networks",
        component: (props: any) => <Act2_NeuralNetworks onComplete={props.next} />
    },
    {
        id: 3,
        title: "Act 3: Deep Learning",
        component: (props: any) => <Act3_DeepLearning onComplete={props.next} />
    },
    {
        id: 4,
        title: "Act 4: Reinforcement Learning",
        component: (props: any) => <Act4_ReinforcementLearning onComplete={props.next} />
    },
    {
        id: 5,
        title: "Act 5: Generative AI",
        component: (props: any) => <Act5_GenAI onComplete={props.next} />
    },
    {
        id: 6,
        title: "Act 6: Multimodality",
        component: (props: any) => <Act6_Multimodality onComplete={props.next} />
    },
    {
        id: 7,
        title: "Act 7: Agents",
        component: (props: any) => <Act7_Agents onComplete={props.next} />
    },
    {
        id: 8,
        title: "Act 8: Safety & Human Role",
        component: (props: any) => <Act8_Safety onComplete={props.next} />
    },
];

export default function LearningFlow() {
    const [currentAct, setCurrentAct] = useState(0);
    const [isLectureMode, setIsLectureMode] = useState(false);

    const nextAct = () => {
        if (currentAct < Acts.length - 1) setCurrentAct(prev => prev + 1);
    };

    const prevAct = () => {
        if (currentAct > 0) setCurrentAct(prev => prev - 1);
    };

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col h-[80vh] relative">

            {/* Instructor Sidebar Overlay */}
            <AnimatePresence>
                {isLectureMode && (
                    <InstructorSidebar
                        actId={Acts[currentAct].id}
                        title={Acts[currentAct].title}
                        onClose={() => setIsLectureMode(false)}
                    />
                )}
            </AnimatePresence>

            {/* Progress Header */}
            <header className="flex items-center justify-between mb-8 px-4">
                <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-1">Inside GenAI</span>
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
                        {Acts[currentAct].title}
                    </h1>
                </div>
                <div className="flex items-center gap-4">
                    {/* Syllabus Link */}
                    <Link
                        href="/syllabus"
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-400 dark:hover:bg-indigo-900/50 transition-colors"
                    >
                        <BookOpen size={14} />
                        Syllabus
                    </Link>

                    {/* Lecture Mode Toggle */}
                    <button
                        onClick={() => setIsLectureMode(!isLectureMode)}
                        className={clsx(
                            "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all",
                            isLectureMode
                                ? "bg-yellow-100 text-yellow-700 ring-2 ring-yellow-400 hover:bg-yellow-200"
                                : "bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400"
                        )}
                    >
                        <Presentation size={14} />
                        {isLectureMode ? "Instructor ON" : "Lecture Mode"}
                    </button>

                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span>{currentAct + 1} / {Acts.length}</span>
                        <div className="w-24 h-1 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-indigo-500"
                                initial={{ width: "0%" }}
                                animate={{ width: `${((currentAct + 1) / Acts.length) * 100}%` }}
                                transition={{ duration: 0.5, ease: "circOut" }}
                            />
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content Area (The "Stage") */}
            <div className={clsx(
                "relative flex-grow bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col transition-all duration-300",
                isLectureMode ? "mr-16" : "" // Slight shift to indicate sidebar presence if needed, though sidebar is fixed right
            )}>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentAct}
                        initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                        transition={{ duration: 0.4 }}
                        className="flex-grow overflow-y-auto p-6 flex flex-col items-center w-full custom-scrollbar"
                    >
                        {Acts[currentAct].component({ next: nextAct })}
                    </motion.div>
                </AnimatePresence>

                {/* Navigation Controls */}
                <div className="p-6 border-t border-gray-100 dark:border-gray-800 flex justify-between bg-gray-50/50 dark:bg-gray-800/50 backdrop-blur-sm">
                    <button
                        onClick={prevAct}
                        disabled={currentAct === 0}
                        className={clsx(
                            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                            currentAct === 0
                                ? "text-gray-300 cursor-not-allowed"
                                : "text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-gray-700"
                        )}
                    >
                        <ChevronLeft size={16} />
                        Previous
                    </button>

                    <button
                        onClick={nextAct}
                        disabled={currentAct === Acts.length - 1}
                        className={clsx(
                            "flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm",
                            currentAct === Acts.length - 1
                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                : "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md"
                        )}
                    >
                        {currentAct === Acts.length - 1 ? "Finish" : "Next Concept"}
                        {currentAct !== Acts.length - 1 && <ChevronRight size={16} />}
                    </button>
                </div>
            </div>
        </div>
    );
}
