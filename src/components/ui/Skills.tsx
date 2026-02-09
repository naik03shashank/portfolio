"use client";

import { motion } from "framer-motion";
import { Server, Brain, Database, Layout, Terminal, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";

const skillCategories = [
    {
        title: "Programming Languages",
        icon: <Terminal className="h-6 w-6" />,
        skills: ["Java", "Python", "JavaScript (JS)", "SQL", "HTML", "CSS"],
        color: "text-blue-400",
        bg: "bg-blue-400/10",
        border: "border-blue-400/20"
    },
    {
        title: "Frameworks & Libraries",
        icon: <Server className="h-6 w-6" />,
        skills: ["Spring Boot", "ReactJS", "NodeJS", "Next.js", "OpenCV", "TensorFlow"],
        color: "text-purple-400",
        bg: "bg-purple-400/10",
        border: "border-purple-400/20"
    },
    {
        title: "Databases & AI",
        icon: <Database className="h-6 w-6" />,
        skills: ["PostgreSQL", "Machine Learning", "Deep Learning", "MongoDB", "NLTK", "OpenAI API"],
        color: "text-emerald-400",
        bg: "bg-emerald-400/10",
        border: "border-emerald-400/20"
    },
    {
        title: "Soft Skills",
        icon: <Code2 className="h-6 w-6" />,
        skills: ["Leadership", "Teamwork", "Problem Solving", "Communication"],
        color: "text-cyan-400",
        bg: "bg-cyan-400/10",
        border: "border-cyan-400/20"
    }
];

export function Skills() {
    return (
        <section id="skills" className="py-20 md:py-32 bg-white/[0.02]">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4"
                    >
                        Technical <span className="text-primary">Expertise</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-muted-foreground max-w-2xl mx-auto"
                    >
                        A diverse set of technologies I&apos;ve mastered through academic excellence and hands-on industry experience.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className={cn(
                                "p-6 rounded-2xl border bg-black/40 backdrop-blur-sm transition-all duration-300 group hover:-translate-y-1",
                                category.border
                            )}
                        >
                            <div className={cn("p-3 rounded-xl w-fit mb-4", category.bg, category.color)}>
                                {category.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4">{category.title}</h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-2 py-1 rounded-md text-xs font-medium bg-white/5 border border-white/10 text-muted-foreground group-hover:text-foreground transition-colors"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
