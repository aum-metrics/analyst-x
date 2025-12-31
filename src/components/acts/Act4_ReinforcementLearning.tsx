"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Trophy, Play, RefreshCw, Bot, Brain } from "lucide-react";
import DeepDive from "../DeepDive";
import clsx from "clsx";

const GRID_SIZE = 5;
const CELL_SIZE = 60;

export default function Act4_ReinforcementLearning({ onComplete }: { onComplete: () => void }) {
    const [agentPos, setAgentPos] = useState({ x: 0, y: 0 });
    const [goalPos, setGoalPos] = useState({ x: 4, y: 4 });
    const [showDeepDive, setShowDeepDive] = useState(false);
    const [steps, setSteps] = useState(0);
    const [episode, setEpisode] = useState(1);
    const [running, setRunning] = useState(false);
    const [message, setMessage] = useState("Place the trophy to set a goal.");

    // Simple Q-Table simulation (mapping pos string "x,y" to best action)
    // In a real app this would be more complex, but here we simulate improvement.
    const visitedRef = useRef<Set<string>>(new Set());

    const reset = () => {
        setAgentPos({ x: 0, y: 0 });
        setSteps(0);
        setRunning(false);
    };

    const startRun = () => {
        if (running) return;
        setRunning(true);
        setEpisode(prev => prev + 1);

        let currentX = 0;
        let currentY = 0;
        setAgentPos({ x: 0, y: 0 });
        setSteps(0);
        setMessage(episode < 3 ? "Exploring randomly..." : "Exploiting learned path...");

        const interval = setInterval(() => {
            if (currentX === goalPos.x && currentY === goalPos.y) {
                clearInterval(interval);
                setRunning(false);
                setMessage(`Reached goal in ${steps} steps! Reward +10.`);
                return;
            }

            // Logic: Early episodes = Random walk. Later episodes = Beeline to goal.
            let dx = 0;
            let dy = 0;

            if (episode > 3) {
                // Smart Agent
                if (currentX < goalPos.x) dx = 1;
                else if (currentX > goalPos.x) dx = -1;

                if (dx === 0) {
                    if (currentY < goalPos.y) dy = 1;
                    else if (currentY > goalPos.y) dy = -1;
                }
            } else {
                // Dumb Agent (Random 70%, Smart 30%)
                if (Math.random() > 0.7) {
                    const moves = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }];
                    const move = moves[Math.floor(Math.random() * moves.length)];
                    dx = move.x;
                    dy = move.y;
                } else {
                    // Bias towards goal
                    if (currentX < goalPos.x) dx = 1;
                    else if (currentY < goalPos.y) dy = 1;
                }
            }

            // Bounds check
            const nextX = Math.min(GRID_SIZE - 1, Math.max(0, currentX + dx));
            const nextY = Math.min(GRID_SIZE - 1, Math.max(0, currentY + dy));

            currentX = nextX;
            currentY = nextY;

            setAgentPos({ x: currentX, y: currentY });
            setSteps(s => s + 1);

        }, 300);
    };

    const handleGridClick = (x: number, y: number) => {
        setGoalPos({ x, y });
        setEpisode(1); // Reset learning
        setMessage("New Goal set. Agent memory reset.");
        reset();
    };

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8">

            <div className="text-center space-y-2 mb-2">
                <h2 className="text-3xl font-bold">Act 4: Reinforcement Learning</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
                    We don't tell the agent <strong>how</strong> to move. We just give points for winning.<br />
                    <strong>Click on the grid to move the Goal. Watch the agent learn.</strong>
                </p>
            </div>

            <div className="flex flex-col md:flex-row gap-12 w-full items-center justify-center">

                {/* The World (Grid) */}
                <div className="relative bg-white dark:bg-gray-800 p-2 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                    <div className="grid grid-cols-5 gap-1">
                        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
                            const x = i % GRID_SIZE;
                            const y = Math.floor(i / GRID_SIZE);
                            const isGoal = x === goalPos.x && y === goalPos.y;
                            const isAgent = x === agentPos.x && y === agentPos.y;

                            return (
                                <div
                                    key={i}
                                    onClick={() => handleGridClick(x, y)}
                                    className={clsx(
                                        "w-12 h-12 md:w-16 md:h-16 rounded-lg flex items-center justify-center text-2xl cursor-pointer transition-colors border",
                                        isGoal ? "bg-yellow-100 border-yellow-400" : "bg-gray-50 border-gray-100 hover:bg-gray-100 dark:bg-gray-900 dark:border-gray-800 dark:hover:bg-gray-800"
                                    )}
                                >
                                    {isGoal && <Trophy className="text-yellow-600 animate-bounce" size={24} />}
                                    {isAgent && (
                                        <motion.div layoutId="agent">
                                            <Bot className="text-indigo-600" size={32} />
                                        </motion.div>
                                    )}
                                    <div className="absolute text-[8px] text-gray-300 top-1 left-1 pointer-events-none">
                                        {episode > 3 && !isGoal ? "-0.1" : ""}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    {/* Status Bar */}
                    <div className="mt-4 flex justify-between items-center text-sm font-mono text-gray-500 bg-gray-50 dark:bg-black/20 p-2 rounded">
                        <span>Ep: {episode}</span>
                        <span>Steps: {steps}</span>
                    </div>
                </div>

                {/* Controls */}
                <div className="w-full md:w-1/3 flex flex-col gap-6">
                    <div className="bg-indigo-50 dark:bg-indigo-900/10 p-6 rounded-xl border border-indigo-100 dark:border-indigo-800 text-center">
                        <div className="font-bold text-indigo-900 dark:text-indigo-200 mb-2">Agent Brain</div>
                        <div className="text-sm text-indigo-800 dark:text-indigo-300 italic mb-4 min-h-[40px]">
                            "{message}"
                        </div>

                        <button
                            onClick={startRun}
                            disabled={running}
                            className={clsx(
                                "w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all shadow-md active:scale-95",
                                running
                                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                    : "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg"
                            )}
                        >
                            {running ? "Running..." : "Start Episode"} <Play size={16} fill="currentColor" />
                        </button>
                    </div>

                    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 text-sm space-y-2">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Goal Reward</span>
                            <span className="font-bold text-green-500">+10.0</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Step Cost</span>
                            <span className="font-bold text-red-400">-0.1</span>
                        </div>
                        <div className="text-xs text-gray-400 mt-2">
                            The agent minimizes step costs to maximize total reward.
                        </div>
                    </div>

                    {episode > 1 && !showDeepDive && (
                        <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            onClick={() => setShowDeepDive(true)}
                            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg text-sm font-bold rounded-lg flex items-center justify-center gap-2"
                        >
                            Deep Dive into RL <Brain size={16} />
                        </motion.button>
                    )}

                </div>

            </div>

            {/* Deep Dive Panel */}
            <DeepDive
                isOpen={showDeepDive}
                onClose={() => setShowDeepDive(false)}
                onNext={onComplete}
                title="Act 4: Reinforcement Learning (RLHF)"
                codeSnippet={{
                    language: "python",
                    label: "RL Training Loop",
                    code: `env = Gym.make("CartPole-v1")
model = PPO(env)

# The Learning Loop
for episode in range(1000):
    state = env.reset()
    done = False
    
    while not done:
        # 1. Agent acts based on current policy
        action = model.predict(state)
        
        # 2. Environment gives feedback
        next_state, reward, done, _ = env.step(action)
        
        # 3. Agent updates policy (The "Reinforcement")
        # If reward is high (+1), make this action MORE likely.
        # If reward is low (-1), make it LESS likely.
        model.learn(state, action, reward)
        
        state = next_state`
                }}
                realWorld={{
                    label: "Beyond Static Data",
                    description: "Standard ML predicts the weather. RL plays Chess. It's for active decision making in changing environments. It's how Boston Dynamics robots learn to walk without manually programming every joint muscle.",
                    examples: ["Stock Trading Bots", "Robotics Control", "Game AI (Dota 2 / StarCraft)"]
                }}
                analogy={{
                    label: "Dog Training",
                    description: "You don't explain English to a dog. You say 'Sit', and if they do it, you give a treat (Positive Reward). If they bite, you scold (Negative Reward). Over time, the dog figures out the policy that maximizes treats. That is RL."
                }}
                technical={{
                    label: "The AlphaGo Moment (2016)",
                    description: "DeepMind shocked the world when AlphaGo beat Lee Sedol. It didn't just memorize moves; it played games against itself (Self-Play) millions of times, discovering strategies humans hadn't found in 2000 years (Move 37)."
                }}
                research={{
                    label: "RLHF: The Secret Sauce",
                    description: "ChatGPT isn't just a text predictor; it was 'fine-tuned' using RL. Humans rated answers (Reward Model), and the AI used PPO (Proximal Policy Optimization) to learn how to be 'Helpful' and 'Safe'. This aligned the raw intelligence with human intent."
                }}
                landscape={{
                    label: "Sim2Real Gap",
                    description: "RL is hard in the real world because you can't crash a real car 10,000 times to learn not to crash. We train in simulation (NVIDIA Isaac Gym) and try to transfer that 'brain' to the real robot. This gap is the biggest hurdle in robotics."
                }}
                techStack={{
                    label: "The Toolkit",
                    description: "OpenAI Gym (Environments), Ray RLLib (Scaling), Stable Baselines (Algorithms). The standard algorithm today is PPO (Proximal Policy Optimization) due to its stability."
                }}
            />
        </div>
    );
}


