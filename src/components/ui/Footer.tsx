"use client";

import Link from "next/link";
import { Github, Linkedin, Twitter, Heart } from "lucide-react";

export function Footer() {
    return (
        <footer className="py-12 border-t border-white/5 bg-[#030303]">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center font-bold text-lg">S</div>
                        <span className="font-bold tracking-tight">Shashank Naik</span>
                    </div>

                    <div className="flex items-center gap-8 text-sm text-muted-foreground">
                        <Link href="#about" className="hover:text-primary transition-colors">About</Link>
                        <Link href="#projects" className="hover:text-primary transition-colors">Projects</Link>
                        <Link href="#contact" className="hover:text-primary transition-colors">Contact</Link>
                    </div>

                    <div className="flex items-center gap-5">
                        <Link href="https://github.com/naik03shashank" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-white transition-colors">
                            <Github className="h-5 w-5" />
                        </Link>
                        <Link href="#" className="text-muted-foreground hover:text-white transition-colors">
                            <Linkedin className="h-5 w-5" />
                        </Link>
                        <Link href="#" className="text-muted-foreground hover:text-white transition-colors">
                            <Twitter className="h-5 w-5" />
                        </Link>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
                    <p>© {new Date().getFullYear()} Shashank Naik. All rights reserved.</p>
                    <p className="flex items-center gap-1.5">
                        Built with <Heart className="h-3 w-3 text-primary fill-primary" /> using Next.js & Tailwind
                    </p>
                </div>
            </div>
        </footer>
    );
}
