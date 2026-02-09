"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, Trophy, Users } from "lucide-react";

const achievements = [
    {
        title: "Software Engineer Intern",
        org: "Mobilean Technologies",
        date: "Oct 2025 - Present",
        desc: "Collaborating with teams to design and implement new features, ensuring high-quality deliverables across software projects.",
        icon: <Briefcase />
    },
    {
        title: "Quantum X Hackathon Winner",
        org: "New Horizon College of Engineering",
        date: "April 11, 2025",
        desc: "Achieved top honors by showcasing exceptional abilities in innovative problem-solving and effective teamwork.",
        icon: <Trophy />
    },
    {
        title: "Project Team Leader",
        org: "New Horizon College of Engineering",
        date: "Jan 2022 - Present",
        desc: "Demonstrated leadership by orchestrating high-performing project teams, boosting productivity and collaboration.",
        icon: <Users />
    },
    {
        title: "Major/Minor Project Team Lead",
        org: "NHCE",
        date: "Current",
        desc: "Successfully led diverse project teams, demonstrating strong communication skills essential for software development roles.",
        icon: <Award />
    }
];

export function Achievements() {
    return (
        <section className="py-20 md:py-32 bg-white/[0.02] overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="text-3xl md:text-5xl font-bold mb-20 text-center">My Professional <span className="text-primary">Journey</span></h2>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/50 via-primary/10 to-transparent -translate-x-1/2" />

                    <div className="space-y-12">
                        {achievements.map((item, idx) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className={`relative flex flex-col md:flex-row gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1/2 z-10 hidden md:block" />

                                <div className="flex-1 md:w-[45%]">
                                    <div className={`p-6 rounded-2xl border border-white/5 bg-white/[0.03] backdrop-blur-sm hover:border-primary/30 transition-colors ${idx % 2 === 0 ? 'text-left' : 'md:text-right'}`}>
                                        <div className={`w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 ${idx % 2 === 0 ? 'mr-auto' : 'md:ml-auto ml-0'}`}>
                                            {item.icon}
                                        </div>
                                        <span className="text-xs font-mono text-primary mb-2 block uppercase tracking-widest">{item.date}</span>
                                        <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                                        <p className="text-sm font-medium text-muted-foreground mb-3">{item.org}</p>
                                        <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
                                    </div>
                                </div>

                                <div className="flex-1 md:w-[45%] hidden md:block" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
