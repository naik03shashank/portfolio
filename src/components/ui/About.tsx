"use client";

import { motion } from "framer-motion";
import { User, Code2, Database, Laptop } from "lucide-react";

export function About() {
    return (
        <section id="about" className="py-20 md:py-32 relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-3">
                            <User className="text-primary h-8 w-8" />
                            About Me
                        </h2>
                        <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                            <p>
                                I am a focused <span className="text-white font-medium">Software Engineer</span> specializing in backend development and the integration of artificial intelligence into scalable applications.
                            </p>
                            <p>
                                As a developer, I leverage my skills in <span className="text-primary">Java, Python, JS, ReactJS, and NodeJS</span> to create innovative systems that address complex challenges. My approach combines robust engineering principles with modern AI models.
                            </p>
                            <p>
                                I thrive in environment where I can solve real-world problems through clean code, efficient database management, and intelligent system design.
                            </p>
                        </div>

                        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors flex gap-4 items-start">
                                <Database className="text-primary h-6 w-6 shrink-0" />
                                <div>
                                    <h3 className="font-semibold mb-1 text-sm">System Architect</h3>
                                    <p className="text-xs text-muted-foreground">Designing scalable backend systems.</p>
                                </div>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors flex gap-4 items-start">
                                <Laptop className="text-primary h-6 w-6 shrink-0" />
                                <div>
                                    <h3 className="font-semibold mb-1 text-sm">AI Integration</h3>
                                    <p className="text-xs text-muted-foreground">Implementing predictive models and LLMs.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative flex justify-center"
                    >
                        <div className="relative w-full aspect-square max-w-[400px]">
                            <div className="absolute inset-0 bg-primary/20 rounded-3xl rotate-6 blur-xl" />
                            <div className="absolute inset-0 bg-blue-500/10 rounded-3xl -rotate-6 blur-xl" />
                            <div className="relative h-full w-full bg-[#111] border border-white/10 rounded-3xl flex items-center justify-center p-8 overflow-hidden group">
                                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent z-10" />

                                <div className="relative z-20 text-center">
                                    <div className="w-24 h-24 bg-primary/20 rounded-full mx-auto mb-4 flex items-center justify-center border border-primary/50">
                                        <Code2 className="h-10 w-10 text-primary" />
                                    </div>
                                    <h4 className="text-xl font-bold mb-1 underline decoration-primary underline-offset-4">Shashank Naik</h4>
                                    <p className="text-primary text-sm font-mono mt-2">Backend & AI Specialist</p>
                                </div>

                                {/* Floating Skills */}
                                <motion.div
                                    animate={{ y: [0, -15, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-10 right-10 p-2 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm z-30"
                                >
                                    <span className="text-xs font-mono text-primary">Next.js</span>
                                </motion.div>
                                <motion.div
                                    animate={{ y: [0, 15, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute bottom-20 left-10 p-2 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm z-30"
                                >
                                    <span className="text-xs font-mono text-cyan-400">Spring</span>
                                </motion.div>
                                <motion.div
                                    animate={{ y: [0, -10, 10, 0], x: [0, 10, -10, 0] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-20 left-4 p-1.5 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm z-30"
                                >
                                    <span className="text-[10px] font-mono text-yellow-400">JS</span>
                                </motion.div>
                                <motion.div
                                    animate={{ y: [0, 20, -20, 0] }}
                                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute bottom-8 right-4 p-1.5 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm z-30"
                                >
                                    <span className="text-[10px] font-mono text-blue-400">Python</span>
                                </motion.div>
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-1/2 -right-2 -translate-y-1/2 p-1.5 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm z-30"
                                >
                                    <span className="text-[10px] font-mono text-emerald-400">NodeJS</span>
                                </motion.div>
                                <motion.div
                                    animate={{ rotate: [0, 5, -5, 0] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-4 left-1/2 -translate-x-1/2 p-1.5 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm z-30"
                                >
                                    <span className="text-[10px] font-mono text-purple-400">ReactJS</span>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
