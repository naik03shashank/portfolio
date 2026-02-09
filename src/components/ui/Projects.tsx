"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, ShieldCheck, Stethoscope, Truck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import Link from "next/link";

const projects = [
    {
        title: "AI Doctor 2.0 – Voice & Vision",
        description: "A cutting-edge medical assistant integrating OpenAI Vision for diagnostics and ElevenLabs/gTTS for voice interaction, wrapped in a Gradio interface.",
        tech: ["Python", "OpenAI Vision", "ElevenLabs", "Gradio", "gTTS"],
        github: "https://github.com/naik03shashank",
        demo: "#",
        image: "bg-red-500/10",
        icon: <Stethoscope className="h-6 w-6 text-red-400" />
    },
    {
        title: "Real Estate Investment Bot",
        description: "An autonomous multi-agent system powered by CrewAI and Groq (Mixtral) that performs deep market research and investment analysis for retail properties.",
        tech: ["CrewAI", "Python", "Groq/Mixtral", "LangChain"],
        github: "https://github.com/naik03shashank",
        demo: "#",
        image: "bg-blue-600/10",
        icon: <Truck className="h-6 w-6 text-blue-500" />
    },
    {
        title: "Authify – Full-Stack Auth Platform",
        description: "Secure authentication system featuring role-based access control (RBAC), JWT in cookies/headers, and automated email workflows for verification and password reset.",
        tech: ["ReactJS", "Bootstrap", "JWT", "RBAC", "Node.js"],
        github: "https://github.com/naik03shashank",
        demo: "#",
        image: "bg-blue-500/10",
        icon: <ShieldCheck className="h-6 w-6 text-blue-400" />
    },
    {
        title: "Medical AI Chatbot",
        description: "An AI-powered chatbot for medical inquiries utilizing generative AI (OpenAI API) and advanced NLP models to provide accurate, context-aware health advice.",
        tech: ["Python", "OpenAI API", "NLP", "Generative AI"],
        github: "https://github.com/naik03shashank",
        demo: "#",
        image: "bg-purple-500/10",
        icon: <Stethoscope className="h-6 w-6 text-purple-400" />
    },
    {
        title: "Transport Management System",
        description: "Scalable backend for logistics with 15+ RESTful APIs. Implements optimistic locking for concurrency and strategic indexing for performance optimization.",
        tech: ["Java 17", "Spring Boot", "PostgreSQL", "REST APIs", "JPA"],
        github: "https://github.com/naik03shashank",
        demo: "#",
        image: "bg-emerald-500/10",
        icon: <Truck className="h-6 w-6 text-emerald-400" />
    }
];

export function Projects() {
    return (
        <section id="projects" className="py-20 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                    <div className="max-w-xl">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold mb-4"
                        >
                            Recent <span className="text-primary">Developments</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-muted-foreground"
                        >
                            Key projects demonstrating full-stack proficiency, AI integration, and enterprise-grade backend architecture.
                        </motion.p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <Button variant="outline" className="rounded-full border-white/10 hover:bg-white/5 gap-2" asChild>
                            <Link href="https://github.com/naik03shashank" target="_blank" rel="noopener noreferrer">
                                <Github className="h-4 w-4" />
                                Full GitHub Profile
                            </Link>
                        </Button>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="group relative flex flex-col h-full bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-300"
                        >
                            <div className={cn("aspect-video relative overflow-hidden", project.image)}>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute inset-0 flex items-center justify-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="p-4 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 shadow-2xl">
                                        {project.icon}
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map((t) => (
                                        <span key={t} className="text-[10px] uppercase tracking-wider font-bold text-primary px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-6 flex-grow leading-relaxed">
                                    {project.description}
                                </p>
                                <div className="flex items-center gap-4 mt-auto">
                                    <Link href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-white transition-colors">
                                        <Github className="h-5 w-5" />
                                    </Link>
                                    <Link href={project.demo} className="text-muted-foreground hover:text-white transition-colors">
                                        <ExternalLink className="h-5 w-5" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
