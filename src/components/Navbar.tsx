import { Github, Linkedin, Code2, Mail, Twitter } from "lucide-react";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
const Navbar = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const links = [
        { name: "GitHub", icon: Github, url: "https://github.com/Himanshu2-8" },
        {
            name: "LinkedIn",
            icon: Linkedin,
            url: "https://linkedin.com/in/himanshu-pragyan",
        },
        {
            name: "CodingProfile",
            icon: Code2,
            url: "https://leetcode.com/u/Architect_04/",
        },
        { name: "Twitter", icon: Twitter, url: "https://twitter.com/Himanshu_348" },
        {
            name: "Contact",
            icon: Mail,
            url: "mailto:pragyan.himanshu2004@gmail.com",
        },
    ];

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.nav
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed top-0 left-0 w-full z-50"
                >
                    <div className="bg-background/95 backdrop-blur border-b border-border">
                        <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 py-3 flex items-center justify-center">
                            <div className="flex w-full sm:w-auto justify-between sm:justify-center sm:gap-6 items-center">
                                {links.map((link) => (
                                    <Tooltip key={link.name} delayDuration={0}>
                                        <TooltipTrigger asChild>
                                            <a
                                                href={link.url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors p-2"
                                                aria-label={link.name}
                                            >
                                                <link.icon className="w-4 h-4" strokeWidth={1.5} />
                                                <span className="hidden md:inline text-xs">{link.name}</span>
                                            </a>
                                        </TooltipTrigger>
                                        <TooltipContent side="bottom" className="text-xs">
                                            <p>{link.name}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.nav>
            )}
        </AnimatePresence>
    );
};

export default Navbar;
