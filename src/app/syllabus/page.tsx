"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Clock, Code, FileText, GraduationCap, Layout, BrainCircuit, ShieldAlert, Cpu, Network } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SyllabusPage() {
    const router = useRouter();

    const phases = [
        {
            title: "Phase I: The Foundations of Learning",
            subtitle: "From Logic to Statistics (Acts 0-2)",
            description: "Why we stopped writing rules and started optimizing functions.",
            color: "bg-blue-50 dark:bg-blue-900/20",
            borderColor: "border-blue-200 dark:border-blue-800",
            icon: <BrainCircuit size={24} className="text-blue-600 dark:text-blue-400" />,
            acts: [
                {
                    id: 0,
                    title: "Act 0: The Limits of Formalism",
                    time: "2 Hours",
                    question: "Why can't we just write down the rules of the world?",
                    topics: ["Symbolic AI & Expert Systems", "The Brittleness Problem", "Software 2.0 Thesis"],
                    lab: "Breaking the Spam Filter (Adversarial Regex)",
                    math: "Combinatorial Explosion",
                    icon: <FileText size={20} />
                },
                {
                    id: 1,
                    title: "Act 1: The Geometry of Optimization",
                    time: "2 Hours",
                    question: "How does a machine 'know' anything?",
                    topics: ["High-Dimensional Vector Spaces", "Loss Landscapes & Convexity", "The Manifold Hypothesis"],
                    lab: "Skiing the Loss Mountain (Manual Gradient Descent)",
                    math: "Partial Derivatives & Gradients",
                    icon: <Layout size={20} />
                },
                {
                    id: 2,
                    title: "Act 2: The Neural Substrate",
                    time: "2.5 Hours",
                    question: "How do simple neurons combine to create complex behaviors?",
                    topics: ["Perceptrons & XOR", "Universal Approximation", "Vanishing Gradients"],
                    lab: "Building MicroGrad (Backprop from Scratch)",
                    math: "Matrix Multiplication & Chain Rule",
                    icon: <Network size={20} />
                }
            ]
        },
        {
            title: "Phase II: The Architectures of Perception",
            subtitle: "Encoding Space, Time, and Semantics (Acts 3-5)",
            description: "How we architect networks to see, plan, and speak.",
            color: "bg-purple-50 dark:bg-purple-900/20",
            borderColor: "border-purple-200 dark:border-purple-800",
            icon: <Cpu size={24} className="text-purple-600 dark:text-purple-400" />,
            acts: [
                {
                    id: 3,
                    title: "Act 3: Geometric Deep Learning",
                    time: "2.5 Hours",
                    question: "How do we encode 'Space' and 'Invariance'?",
                    topics: ["Convolutional Neural Networks", "Inductive Biases & Equivariance", "Adversarial Robustness"],
                    lab: "Fooling the Classifier (Adversarial Noise)",
                    math: "Convolution & Pooling Mechanics",
                    icon: <Layout size={20} />
                },
                {
                    id: 4,
                    title: "Act 4: Reinforcement Learning",
                    time: "2.5 Hours",
                    question: "How do we learn from consequences?",
                    topics: ["Agent-Environment Loop", "Exploration vs Exploitation", "Credit Assignment Problem"],
                    lab: "Training a Lunar Lander (PPO)",
                    math: "Bellman Equation",
                    icon: <BrainCircuit size={20} />
                },
                {
                    id: 5,
                    title: "Act 5: Transformers & LLMs",
                    time: "3 Hours",
                    question: "How do we model the probability of the next token?",
                    topics: ["Self-Attention Mechanism", "Scaling Laws (Chinchilla)", "Emergence & Grokking"],
                    lab: "Build a NanoGPT (Character Transformer)",
                    math: "Softmax & Dot-Product Attention",
                    icon: <FileText size={20} />
                }
            ]
        },
        {
            title: "Phase III: The Frontier",
            subtitle: "Retrieval, Reasoning, and Safety (Acts 6-8)",
            description: "Building systems that can work, remember, and align with human values.",
            color: "bg-amber-50 dark:bg-amber-900/20",
            borderColor: "border-amber-200 dark:border-amber-800",
            icon: <ShieldAlert size={24} className="text-amber-600 dark:text-amber-400" />,
            acts: [
                {
                    id: 6,
                    title: "Act 6: RAG & Vector Databases",
                    time: "2 Hours",
                    question: "How do we give the model infinite memory?",
                    topics: ["Embeddings vs Keywords", "Curse of Dimensionality", "HNSW Indexing"],
                    lab: "Chat with your PDF (RAG Pipeline)",
                    math: "Cosine Similarity vs Euclidean",
                    icon: <Layout size={20} />
                },
                {
                    id: 7,
                    title: "Act 7: Autonomous Agents",
                    time: "2 Hours",
                    question: "How do we move from 'Chat' to 'Work'?",
                    topics: ["ReAct Pattern (Reason+Act)", "Cognitive Architectures", "Tree of Thoughts"],
                    lab: "The Research Assistant Agent",
                    math: "Graph State Traversal",
                    icon: <Network size={20} />
                },
                {
                    id: 8,
                    title: "Act 8: Safety & Alignment",
                    time: "1.5 Hours",
                    question: "How do we ensure it aligns with us?",
                    topics: ["Specs Gaming & Reward Hacking", "RLHF & Constitutional AI", "The Waluigi Effect"],
                    lab: "Red Teaming & Jailbreaking",
                    math: "Inverse Scaling Laws",
                    icon: <ShieldAlert size={20} />
                }
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans selection:bg-yellow-200 dark:selection:bg-yellow-900">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 h-16 flex items-center justify-between px-6 lg:px-12">
                <div className="flex items-center gap-4">
                    <Link href="/" className="hover:bg-neutral-100 dark:hover:bg-neutral-800 p-2 rounded-full transition-colors">
                        <ArrowLeft size={20} className="text-neutral-600 dark:text-neutral-400" />
                    </Link>
                    <div>
                        <h1 className="text-lg font-bold tracking-tight">CS501: The Physics of Intelligence</h1>
                        <p className="text-xs text-neutral-500 font-mono">20-HOUR COURSEWORK • MODERN GENAI</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden md:flex items-center gap-1 text-xs font-medium px-3 py-1 bg-neutral-100 dark:bg-neutral-900 rounded-full border border-neutral-200 dark:border-neutral-800">
                        <GraduationCap size={14} className="text-neutral-500" />
                        <span>Advanced Track</span>
                    </div>
                </div>
            </header>

            <main className="pt-32 pb-24 px-6 lg:px-12 max-w-6xl mx-auto">

                <div className="mb-12 text-center max-w-2xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">The Curriculum</h2>
                    <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        A rigorous first-principles journey through the Generative AI stack.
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
                                    <div key={act.id} className="p-6 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors group">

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
                                                "{act.question}"
                                            </p>
                                        </div>

                                        {/* Sections */}
                                        <div className="space-y-4">
                                            {/* Topics */}
                                            <div>
                                                <h5 className="flex items-center gap-2 text-xs font-bold uppercase text-neutral-400 mb-2">
                                                    <BookOpen size={12} /> Key Topics
                                                </h5>
                                                <ul className="text-sm space-y-1">
                                                    {act.topics.map((t, idx) => (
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

                                    </div>
                                ))}
                            </div>
                        </motion.section>
                    ))}
                </div>

                {/* Footer Call to Action */}
                <div className="mt-20 text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-neutral-900 dark:bg-white text-white dark:text-black font-bold rounded-full text-lg hover:scale-105 transition-transform shadow-xl"
                    >
                        Start Information <ArrowLeft className="rotate-180" size={20} />
                    </Link>
                    <p className="mt-4 text-sm text-neutral-500">
                        Prerequisites: Introduction to Calculus & Linear Algebra (Recommended)
                    </p>
                </div>

            </main>
        </div>
    );
}
