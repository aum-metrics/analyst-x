"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MessageSquare, Cog, Calculator, Database, CheckCircle, Search, Hammer } from "lucide-react";
import DeepDive from "../DeepDive";
import clsx from "clsx";

const STEPS = [
    { id: "input", label: "User Prompt", icon: <MessageSquare size={18} /> },
    { id: "plan", label: "Orchestrator", icon: <Cog size={18} /> },
    { id: "tool", label: "Tool Use", icon: <Calculator size={18} /> },
    { id: "response", label: "Final Answer", icon: <CheckCircle size={18} /> },
];

export default function Act7_Agents({ onComplete }: { onComplete: () => void }) {
    const [isRunning, setIsRunning] = useState(false);
    const [activeStep, setActiveStep] = useState<string | null>(null);
    const [showDeepDive, setShowDeepDive] = useState(false);
    const [logs, setLogs] = useState<string[]>([]);
    const [completed, setCompleted] = useState(false);

    const runAgent = () => {
        setIsRunning(true);
        setLogs([]);
        setActiveStep("input");

        // Simulation Sequence
        addLog("User: 'What is 25 * 45 plus the GDP of India?'");

        setTimeout(() => {
            setActiveStep("plan");
            addLog("Orchestrator: I need to calculate math and search data.");
        }, 1500);

        setTimeout(() => {
            setActiveStep("tool");
            addLog("Tool: Calling Search('India GDP')...");
        }, 3000);

        setTimeout(() => {
            addLog("Tool: Calling Calculator(25 * 45)...");
        }, 4500);

        setTimeout(() => {
            setActiveStep("response");
            addLog("Agent: '1125 + 3.4 Trillion USD...'");
            setCompleted(true);
            setIsRunning(false);
        }, 6000);
    };

    const addLog = (msg: string) => {
        setLogs(prev => [...prev, msg]);
    };

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8">

            <div className="text-center space-y-2 mb-2">
                <h2 className="text-3xl font-bold">Act 7: Agents are Systems</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
                    Models just talk. Agents act. They use tools to solve multi-step problems.<br />
                    <strong>Send a complex query to watch the pipeline execute.</strong>
                </p>
            </div>

            <div className="w-full flex flex-col gap-8 items-center">

                {/* Pipeline Viz */}
                <div className="flex flex-col md:flex-row items-center gap-4 w-full justify-center">
                    {STEPS.map((step, i) => (
                        <div key={step.id} className="flex items-center gap-4">
                            <motion.div
                                className={clsx(
                                    "w-16 h-16 rounded-full flex flex-col items-center justify-center border-2 z-10 bg-white dark:bg-gray-800 transition-colors",
                                    activeStep === step.id
                                        ? "border-indigo-500 text-indigo-600 shadow-lg shadow-indigo-100 dark:shadow-indigo-900/20"
                                        : "border-gray-200 dark:border-gray-700 text-gray-400"
                                )}
                                animate={activeStep === step.id ? { scale: 1.1 } : { scale: 1 }}
                            >
                                {step.icon}
                                <div className="text-[9px] font-bold uppercase mt-1">{step.label}</div>
                            </motion.div>

                            {i < STEPS.length - 1 && (
                                <div className="w-12 h-1 bg-gray-200 dark:bg-gray-700 overflow-hidden relative">
                                    <motion.div
                                        className="h-full bg-indigo-500"
                                        initial={{ x: "-100%" }}
                                        animate={{
                                            x: activeStep === STEPS[i + 1].id || (activeStep === 'response' && i === 2)
                                                ? "0%"
                                                : "-100%"
                                        }}
                                        transition={{ duration: 0.5 }}
                                    />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Terminal / Logs */}
                <div className="w-full max-w-2xl bg-gray-900 text-green-400 font-mono text-xs p-6 rounded-xl shadow-inner min-h-[200px] flex flex-col">
                    <div className="flex items-center gap-2 border-b border-gray-700 pb-2 mb-2 text-gray-500">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <span className="ml-2">agent_executor.log</span>
                    </div>

                    <div className="flex flex-col gap-2">
                        {logs.map((log, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                            >
                                <span className="opacity-50 mr-2">{new Date().toLocaleTimeString()}</span>
                                {log}
                            </motion.div>
                        ))}
                        {isRunning && (
                            <motion.div
                                animate={{ opacity: [0, 1, 0] }}
                                className="w-2 h-4 bg-green-500 inline-block"
                            />
                        )}
                    </div>
                </div>

                {/* Controls */}
                <div className="flex flex-col items-center gap-4">
                    {!isRunning && !completed && (
                        <button
                            onClick={runAgent}
                            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-lg flex items-center gap-2"
                        >
                            Run Complex Task
                        </button>
                    )}

                    {completed && !showDeepDive && (
                        <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            onClick={() => setShowDeepDive(true)}
                            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg text-sm font-bold rounded-lg flex items-center justify-center gap-2"
                        >
                            Deep Dive into Agents <Hammer size={16} />
                        </motion.button>
                    )}
                </div>

                {/* Deep Dive Panel */}
                <DeepDive
                    isOpen={showDeepDive}
                    onClose={() => setShowDeepDive(false)}
                    onNext={onComplete}
                    title="Act 7: Agents & Orchestration"
                    codeSnippet={{
                        language: "python",
                        label: "ReAct Agent Loop",
                        code: `class Agent:
    def __init__(self, tools, llm):
        self.tools = tools
        self.llm = llm

    def run(self, user_query):
        # 1. Thought: What should I do?
        prompt = f"Question: {user_query}. Think about steps."
        response = self.llm.generate(prompt)
        
        while "FINAL ANSWER" not in response:
            # 2. Action: Pick a tool
            if "Action: Search" in response:
                result = self.tools.search.run(response.query)
            elif "Action: Calc" in response:
                result = self.tools.calc.run(response.math)
            
            # 3. Observation: Feed result back to Brain
            prompt += f"\\nObservation: {result}\\nNext Thought:"
            response = self.llm.generate(prompt)
            
        return response # Final Answer`
                    }}
                    realWorld={{
                        label: "From Chatbot to Employee",
                        description: "A chatbot waits for you to type. An Agent has a goal and loops until it finishes. It works while you sleep. We are moving from 'Co-pilots' (Assistance) to 'Autopilots' (Delegation).",
                        examples: ["Devin (Software Engineer)", "Travel Booking Agents", "Customer Support Triage"]
                    }}
                    analogy={{
                        label: "The Intern with a Toolbox",
                        description: "The LLM is just the brain (Common Sense). The Analysis Tool is a Calculator. The Web Search is an Encyclopedia. The 'Agent' is the workflow that lets the brain decide WHICH tool to pick up to solve the problem."
                    }}
                    technical={{
                        label: "ReAct Pattern",
                        description: "Reason + Act. The main loop of an agent: 1. Thought ('I need to check the weather') 2. Action (Call WeatherAPI) 3. Observation (API returns 'Rain') 4. Repeat. It creates an internal monologue to solve multi-step problems."
                    }}
                    research={{
                        label: "The 'AutoGPT' Chaos (2023)",
                        description: "Developers hooked GPT-4 to a loop and told it to 'Make Money'. It created chaos, spurious files, and infinite loops. We learned that Agents need strict constraints and 'State Machines' (LangGraph) rather than pure unbridled autonomy."
                    }}
                    landscape={{
                        label: "Multi-Agent Swarms",
                        description: "Single agents get confused. The trend is 'Swarms': A 'Researcher Agent' gathers data, a 'Writer Agent' drafts text, and a 'Manager Agent' critiques it. Specialization beats generalization."
                    }}
                    techStack={{
                        label: "The Ecosystem",
                        description: "LangChain (The Glue), LangGraph (State Control), CrewAI (Multi-Agent). The 'Function Calling' capability of OpenAI models is the standard API for connecting tools."
                    }}
                />
            </div>
        </div>
    );
}


