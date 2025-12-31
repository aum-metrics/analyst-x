"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Database, Brain, Network, Shield, Layers, ChevronUp, ChevronDown } from "lucide-react";
import clsx from "clsx";

const LAYERS = [
    {
        id: "hardware",
        icon: Cpu,
        label: "1. The Engine (Compute)",
        color: "bg-gray-800 text-gray-100",
        borderColor: "border-gray-600",
        description: "The physical substrate. It connects energy to mathematics. Without the specialized parallel processing of GPUs/TPUs, modern AI would literally freeze.",
        sections: [
            { title: "The Silicon", items: ["NVIDIA H100 (The King)", "Google TPU v5p", "AMD MI300", "Groq (LPU)"] },
            { title: "Infrastructure", items: ["AWS UltraClusters", "Azure AI Infrastructure", "CoreWeave", "Lambda Labs"] },
            { title: "Bottlenecks", items: ["HBM3 Memory Bandwidth", "Interconnect Speed (NVLink)", "Energy Consumption (GW scale)"] }
        ],
        details: {
            summary: "Compute is the new oil. The ability to perform matrix multiplications at scale determines the capability of the model.",
            history: "Started with gaming GPUs (AlexNet 2012). Transformers (2017) demanded massive parallelism. Now we build 'AI Supercomputers' where the network is as important as the chip.",
            ecosystem: "NVIDIA has a near-monopoly due to CUDA software moat. Google TPUs are efficient for training. Groq and Cerebras are pushing novel architectures for inference speed.",
            future: "Optical Computing? 1-bit LLMs to reduce memory needs? The race is to reduce $/token."
        }
    },
    {
        id: "models",
        icon: Brain,
        label: "2. The Brain (Foundation Models)",
        color: "bg-indigo-600 text-white",
        borderColor: "border-indigo-400",
        description: "The core intelligence. Compressed internet knowledge frozen in weights. Only a few players can afford to train the biggest ones.",
        sections: [
            { title: "Frontier (Closed)", items: ["GPT-4o (OpenAI)", "Claude 3.5 Sonnet (Anthropic)", "Gemini 1.5 Pro (Google)"] },
            { title: "Open Weights", items: ["Llama 3 (Meta)", "Mistral Large", "Qwen 2.5", "DeepSeek"] },
            { title: "New Architectures", items: ["Mixture of Experts (MoE)", "Mamba (SSM)", "Reasoning Models (o1)"] }
        ],
        details: {
            summary: "These are prediction engines trained on trillions of tokens. They function as the reasoning kernel for applications.",
            history: "BERT (2018) -> GPT-2 (2019) -> GPT-3 (2020) -> ChatGPT (2022). The exponential scaling law holds true: more compute + more data = smarter AI.",
            ecosystem: "A split market: 'Closed' API providers for peak intelligence, and 'Open' models for privacy/control. specialized models (Math, Code, Bio) are emerging.",
            future: "Agents that 'think' before speaking (System 2). multimodal native (native audio/video understanding)."
        }
    },
    {
        id: "context",
        icon: Database,
        label: "3. Context & Memory (Data)",
        color: "bg-teal-600 text-white",
        borderColor: "border-teal-400",
        description: "Models are frozen in time. This layer gives them 'Eyes' (current data) and 'Memory' (past interactions). Bridges frozen weights with live reality.",
        sections: [
            { title: "Vector Databases", items: ["Pinecone", "Weaviate", "ChromaDB", "pgvector (Postgres)"] },
            { title: "Ingestion / ETL", items: ["Unstructured.io", "LlamaIndex", "LangChain Document Loaders"] },
            { title: "Standards", items: ["MCP (Model Context Protocol)", "Graph RAG (Knowledge Graphs)"] }
        ],
        details: {
            summary: "RAG (Retrieval Augmented Generation) prevents hallucinations by providing facts. The context window is the 'RAM' of the AI.",
            history: "Started with simple semantic search. Evolved to RAG. Now moving to 'Long Context' (1M+ tokens) which challenges the need for external databases.",
            ecosystem: "Vector DBs are hot, but traditional DBs (Postgres, Mongo) are adding vector search. Knowledge Graphs are making a comeback for complex reasoning.",
            future: "Infinite context windows? 'MemGPT' style operating systems where the AI manages its own long-term memory hierarchy."
        }
    },
    {
        id: "orchestration",
        icon: Network,
        label: "4. Orchestration (Agents & Logic)",
        color: "bg-orange-600 text-white",
        borderColor: "border-orange-400",
        description: "The 'Manager' layer. It decides WHAT to do with the intelligence. Turns a chatbot into a worker by giving it plans, tools, and loops.",
        sections: [
            { title: "Frameworks", items: ["LangChain", "LangGraph (Cyclic)", "Microsoft AutoGen", "CrewAI"] },
            { title: "Concepts", items: ["ReAct (Reason + Act)", "Review/Critique Loops", "Tool Use / Function Calling"] },
            { title: "The Shift", items: ["From 'Chat' → To 'Workflows'", "From 'Zero-shot' → To 'Multi-shot'"] }
        ],
        details: {
            summary: "An LLM is just a brain in a jar. Orchestration gives it hands (tools) and a process (workflow).",
            history: "2023 was the year of 'AutoGPT' (chaos). 2024 is the year of 'Flow Engineering' (control). Reliability is now preferred over autonomy.",
            ecosystem: "LangChain won the prototype war. LangGraph and AutoGen are fighting for the complex agent market. Enterprise uses custom hard-coded flows.",
            future: "Multi-Agent Swarms where specialist agents (Coder, Reviewer, Manager) collaborate on complex tasks asynchronously."
        }
    },
    {
        id: "interface",
        icon: Layers,
        label: "5. The Interface (App Layer)",
        color: "bg-white text-gray-900",
        borderColor: "border-gray-300",
        description: "Where humans touch the magic. The UX is shifting from 'Chatboxes' to 'Generative UIs' where the interface itself adapts to the user.",
        sections: [
            { title: "AI SDKs", items: ["Vercel AI SDK (Streaming)", "Streamlit / Gradio (Data Apps)"] },
            { title: "UX Patterns", items: ["Generative UI (React Server Components)", "Copilot Sidebar", "Inline Edit"] },
            { title: "Modalities", items: ["Text", "Voice (OpenAI Realtime)", "Vision (Multimodal)"] }
        ],
        details: {
            summary: "The chatbox is just the command line of AI. The future is invisible AI that manifests UI elements when needed.",
            history: "Chatbots -> Copilots (Sidebars) -> Agents (Background workers). We are moving away from 'Prompt Engineering' for users.",
            ecosystem: "Vercel is leading the React integration. Mobile native AI (Apple Intelligence) will change how we interact with apps.",
            future: "Voice-first interfaces (Her). Ambient computing where the AI predicts what UI you need before you ask."
        }
    },
    {
        id: "safety",
        icon: Shield,
        label: "6. The Guardrails (Safety)",
        color: "bg-red-50 text-red-800",
        borderColor: "border-red-200",
        description: "The immune system. Ensures the AI aligns with human values and business rules. Essential for enterprise adoption.",
        sections: [
            { title: "Guardrails", items: ["NeMo Guardrails (NVIDIA)", "Guardrails AI", "Lakera (Security)"] },
            { title: "Evaluation", items: ["RAGAS (RAG scoring)", "Arize Phoenix (Tracing)", "Human Eval"] },
            { title: "Risks", items: ["Prompt Injection (Jailbreak)", "Hallucination", "Data Leakage (PII)"] }
        ],
        details: {
            summary: "You can't deploy if you can't trust it. Safety is now a separate engineering discipline (AI Security).",
            history: "RLHF (Reinforcement Learning from Human Feedback) aligned the models. Now we need runtime checks for 'Jailbreaks'.",
            ecosystem: "A new industry of 'LLM Ops' and 'LLM Security' startups. Enterprises demand audit logs and deterministic behavior.",
            future: "Formal Verification? 'Constitutional AI' where models police themselves? Regulation (EU AI Act)."
        }
    }
];

export default function GenAIArchitecture() {
    const [visibleLayers, setVisibleLayers] = useState<number>(0);
    const [expandedLayer, setExpandedLayer] = useState<string | null>(null);

    // Animate layers in one by one
    useEffect(() => {
        if (visibleLayers < LAYERS.length) {
            const timeout = setTimeout(() => {
                setVisibleLayers(prev => prev + 1);
            }, 600);
            return () => clearTimeout(timeout);
        }
    }, [visibleLayers]);

    return (
        <div className="w-full max-w-4xl mx-auto p-4 sm:p-0">
            <h3 className="text-2xl font-bold text-center mb-8">The Ecosystem Stack</h3>

            <div className="flex flex-col-reverse gap-4 relative">
                {LAYERS.map((layer, index) => (
                    <motion.div
                        key={layer.id}
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{
                            opacity: index < visibleLayers ? 1 : 0,
                            y: index < visibleLayers ? 0 : 50,
                            scale: index < visibleLayers ? 1 : 0.9
                        }}
                        transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
                        className={clsx(
                            "relative z-10 w-full rounded-2xl border-2 shadow-sm hover:shadow-xl transition-all cursor-pointer overflow-hidden",
                            layer.color,
                            layer.borderColor,
                            index >= visibleLayers && "pointer-events-none absolute"
                            // expandedLayer === layer.id ? "ring-2 ring-indigo-500 scale-[1.02] shadow-2xl" : "hover:scale-[1.01]"
                        )}
                        onClick={() => setExpandedLayer(expandedLayer === layer.id ? null : layer.id)}
                    >
                        {/* Header Row */}
                        <div className="p-6 flex items-center justify-between">
                            <div className="flex items-center gap-6">
                                <div className="p-3 bg-black/10 rounded-xl">
                                    <layer.icon size={32} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-2xl">{layer.label}</h4>
                                    <div className="text-sm opacity-80 uppercase tracking-widest font-bold mt-1">
                                        Layer {index + 1}
                                    </div>
                                </div>
                            </div>
                            {expandedLayer === layer.id ? <ChevronUp size={28} /> : <ChevronDown size={28} />}
                        </div>

                        {/* Expanded Content */}
                        <AnimatePresence>
                            {expandedLayer === layer.id && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="bg-black/5 border-t border-black/10"
                                >
                                    <div className="p-8 space-y-8">
                                        <p className="text-lg leading-relaxed font-medium opacity-90">
                                            {layer.description}
                                        </p>

                                        {/* Three Column Visuals */}
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                            {layer.sections.map((section, idx) => (
                                                <div key={idx} className="bg-white/40 dark:bg-black/20 p-4 rounded-xl">
                                                    <div className="text-xs uppercase font-extrabold opacity-60 mb-3 border-b border-black/10 pb-2">
                                                        {section.title}
                                                    </div>
                                                    <div className="flex flex-col gap-2">
                                                        {section.items.map(item => (
                                                            <div key={item} className="flex items-start gap-2">
                                                                <span className="opacity-50 mt-1">•</span>
                                                                <span className="text-sm font-semibold opacity-90 leading-tight">
                                                                    {item}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Deep Dive Details */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-black/10">
                                            <div>
                                                <div className="text-xs uppercase font-extrabold opacity-60 mb-2">History & Context</div>
                                                <p className="text-sm leading-relaxed opacity-80">{layer.details.history}</p>
                                            </div>
                                            <div>
                                                <div className="text-xs uppercase font-extrabold opacity-60 mb-2">Current Ecosystem</div>
                                                <p className="text-sm leading-relaxed opacity-80">{layer.details.ecosystem}</p>
                                            </div>
                                            <div className="md:col-span-2">
                                                <div className="text-xs uppercase font-extrabold opacity-60 mb-2">Future Outlook</div>
                                                <p className="text-sm leading-relaxed opacity-80 italic">{layer.details.future}</p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </div>

            {/* Connecting Lines (Visual Fluff) */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-20 flex justify-center">
                <div className="w-0.5 h-full bg-gradient-to-t from-gray-300 via-indigo-300 to-gray-300 dash p-1" />
            </div>

            {visibleLayers === LAYERS.length && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-8 text-center text-gray-500 italic text-sm"
                >
                    Tap any layer to explore the stack details.
                </motion.div>
            )}
        </div>
    );
}
