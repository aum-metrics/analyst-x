"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Clock, Code, GraduationCap } from "lucide-react";
import Link from "next/link";

import { GenAIPhases } from "@/data/courses/genai";
import { DataSciencePhases } from "@/data/courses/datascience";
import clsx from "clsx";
import InstructorSidebar from "@/components/InstructorSidebar";
import { AnimatePresence } from "framer-motion";

export default function SyllabusPage() {

    const [activeTrack, setActiveTrack] = useState<"genai" | "ds">("genai");
    const [selectedLecture, setSelectedLecture] = useState<{ track: "genai" | "ds"; actId: number; title: string } | null>(null);

    const phases = activeTrack === "genai" ? GenAIPhases : DataSciencePhases;
    const courseTitle = activeTrack === "genai" ? "CS501: The Physics of Intelligence" : "DS501: Commercial Data Science";
    const courseSubtitle = activeTrack === "genai" ? "20-HOUR COURSEWORK • MODERN GENAI" : "20-HOUR COURSEWORK • APPLIED ANALYTICS";

    return (
        <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans selection:bg-yellow-200 dark:selection:bg-yellow-900">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 h-16 flex items-center justify-between px-6 lg:px-12">
                <div className="flex items-center gap-4">
                    <Link href="/" className="hover:bg-neutral-100 dark:hover:bg-neutral-800 p-2 rounded-full transition-colors">
                        <ArrowLeft size={20} className="text-neutral-600 dark:text-neutral-400" />
                    </Link>
                    <div>
                        <h1 className="text-lg font-bold tracking-tight">{courseTitle}</h1>
                        <p className="text-xs text-neutral-500 font-mono">{courseSubtitle}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex p-1 bg-neutral-100 dark:bg-neutral-900 rounded-full border border-neutral-200 dark:border-neutral-800">
                        <button
                            onClick={() => setActiveTrack("genai")}
                            className={clsx(
                                "px-4 py-1.5 rounded-full text-xs font-bold transition-all",
                                activeTrack === "genai"
                                    ? "bg-white dark:bg-neutral-800 text-black dark:text-white shadow-sm"
                                    : "text-neutral-500 hover:text-neutral-700"
                            )}
                        >
                            GenAI Track
                        </button>
                        <button
                            onClick={() => setActiveTrack("ds")}
                            className={clsx(
                                "px-4 py-1.5 rounded-full text-xs font-bold transition-all",
                                activeTrack === "ds"
                                    ? "bg-white dark:bg-neutral-800 text-black dark:text-white shadow-sm"
                                    : "text-neutral-500 hover:text-neutral-700"
                            )}
                        >
                            Data Science Track
                        </button>
                    </div>
                </div>
            </header>

            <main className="pt-32 pb-24 px-6 lg:px-12 max-w-6xl mx-auto">

                <div className="mb-12 text-center max-w-2xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">The Curriculum</h2>
                    <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        A rigorous first-principles journey.
                        Designed for engineers who want to understand the <span className="font-semibold text-neutral-900 dark:text-neutral-100 italic">why</span>, not just the <span className="font-semibold text-neutral-900 dark:text-neutral-100 italic">how</span>.
                    </p>
                </div>

                <div className="space-y-12">
                    {phases.map((phase, i) => (
                        <motion.section
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`rounded-3xl border-2 ${phase.borderColor} overflow-hidden`}
                            id={`phase-${i}`}
                        >
                            {/* Phase Header */}
                            <div className={`${phase.color} p-8 border-b ${phase.borderColor}`}>
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h3 className="text-2xl font-bold mb-2">{phase.title}</h3>
                                        <p className="font-mono text-sm uppercase tracking-wider opacity-70">{phase.subtitle}</p>
                                    </div>
                                    <div className="p-3 bg-white dark:bg-black/10 rounded-xl shadow-sm">
                                        {phase.icon}
                                    </div>
                                </div>
                                <p className="text-neutral-600 dark:text-neutral-300 max-w-xl">
                                    {phase.description}
                                </p>
                            </div>

                            {/* Acts Grid */}
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x dark:divide-neutral-800 divide-neutral-200 bg-white dark:bg-neutral-900/50">
                                {phase.acts.map((act) => (
                                    <div key={act.id} className="p-6 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors group flex flex-col h-full">

                                        {/* Act Header */}
                                        <div className="mb-4">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                                                    Module 0{act.id}
                                                </span>
                                                <div className="flex items-center gap-1 text-xs font-medium text-neutral-500 bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded">
                                                    <Clock size={12} /> {act.time}
                                                </div>
                                            </div>
                                            <h4 className="text-lg font-bold leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                {act.title}
                                            </h4>
                                        </div>

                                        {/* Question */}
                                        <div className="mb-6 min-h-[3rem]">
                                            <p className="text-sm text-neutral-600 dark:text-neutral-400 italic">
                                                &quot;{act.question}&quot;
                                            </p>
                                        </div>

                                        {/* Sections */}
                                        <div className="space-y-4 flex-grow">
                                            {/* Topics */}
                                            <div>
                                                <h5 className="flex items-center gap-2 text-xs font-bold uppercase text-neutral-400 mb-2">
                                                    <BookOpen size={12} /> Key Topics
                                                </h5>
                                                <ul className="text-sm space-y-1">
                                                    {act.topics?.map((t, idx) => (
                                                        <li key={idx} className="text-neutral-700 dark:text-neutral-300">• {t}</li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* Lab */}
                                            <div className="bg-yellow-50 dark:bg-yellow-900/10 p-3 rounded-lg border border-yellow-100 dark:border-yellow-900/30">
                                                <h5 className="flex items-center gap-2 text-xs font-bold uppercase text-yellow-700 dark:text-yellow-500 mb-1">
                                                    <Code size={12} /> Pro Lab
                                                </h5>
                                                <p className="text-sm font-medium text-yellow-900 dark:text-yellow-100">
                                                    {act.lab}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="pt-6 mt-6 border-t border-neutral-100 dark:border-neutral-800">
                                            <button
                                                onClick={() => setSelectedLecture({ track: activeTrack, actId: act.id, title: act.title })}
                                                className="w-full py-2 text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 border border-neutral-200 dark:border-neutral-800 rounded hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all flex items-center justify-center gap-2"
                                            >
                                                <GraduationCap size={14} /> View Lecture Notes
                                            </button>
                                        </div>

                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    ))}
                </div>

                {/* Footer Call to Action */}
                <div className="mt-20 text-center">
                    <Link
                        href={activeTrack === "genai" ? "/genai" : "/ds"}
                        className="inline-flex items-center gap-2 px-8 py-4 bg-neutral-900 dark:bg-white text-white dark:text-black font-bold rounded-full text-lg hover:scale-105 transition-transform shadow-xl"
                    >
                        Start {activeTrack === "genai" ? "GenAI" : "Data Science"} Track <ArrowLeft className="rotate-180" size={20} />
                    </Link>
                    <p className="mt-4 text-sm text-neutral-500">
                        Prerequisites: {activeTrack === "genai" ? "Introduction to Calculus" : "Basic Python Literacy"}
                    </p>
                </div>

            </main>

            <AnimatePresence>
                {selectedLecture && (
                    <InstructorSidebar
                        actId={selectedLecture.actId}
                        track={selectedLecture.track}
                        title={selectedLecture.title}
                        onClose={() => setSelectedLecture(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
