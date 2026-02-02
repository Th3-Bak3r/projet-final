import { Check, ChevronRight, Video } from "lucide-react";
import TiltedImage from "../components/TiltImage";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
    const navigate = useNavigate();

    const specialFeatures = [
        "No design skills needed",
        "Fast generation",
        "High CTR templates",
    ];

    return (
        <div className="relative flex flex-col items-center justify-center px-4 md:px-16 lg:px-24 xl:px-32">
            <div className="absolute top-30 -z-10 left-1/4 size-72 bg-red-600/30 blur-[300px]"></div>
            <motion.a href="/generate" className="group flex items-center gap-2 rounded-full p-1 pr-3 mt-44 text-red-100 bg-red-600/10 border border-red-600/20"
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                <span className="bg-red-600 text-white text-[10px] px-3.5 py-1 rounded-full font-bold uppercase tracking-wider">
                    NEW
                </span>
                <p className="flex items-center gap-1 text-sm font-medium">
                    <span>Generate your first thumbnail for free</span>
                    <ChevronRight size={14} className="group-hover:translate-x-0.5 transition duration-300" />
                </p>
            </motion.a>
            <motion.h1 className="text-5xl md:text-7xl font-bold max-w-4xl text-center mt-6 leading-tight text-white"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
            >
                AI Thumbnail Generator for your <span className="move-gradient px-4 rounded-2xl text-nowrap text-white">Videos.</span>
            </motion.h1>
            <motion.p className="text-lg text-center text-zinc-400 max-w-2xl mt-6 leading-relaxed"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                Stop wasting hours on design. Get high-converting thumbnails in seconds with our advanced AI tailored for creators.
            </motion.p>
            <motion.div className="flex items-center gap-4 mt-10"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                <button onClick={()=>navigate('/generate')} className="bg-red-600 hover:bg-red-700 text-white rounded-full px-8 py-4 transition-all active:scale-95 font-bold shadow-xl shadow-red-600/20">
                    Generate now
                </button>
                {/* <button className="flex items-center gap-2 border border-white/10 hover:bg-white/5 transition rounded-full px-8 py-4 font-bold text-zinc-200">
                    <Video size={18} strokeWidth={2} />
                    <span>See Demo</span>
                </button> */}
            </motion.div>

            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14 mt-16">
                {specialFeatures.map((feature, index) => (
                    <motion.p className="flex items-center gap-2" key={index}
                        initial={{ y: 30, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 0.3 }}
                    >
                        <Check className="size-5 text-red-600" />
                        <span className="text-zinc-500 text-sm font-medium">{feature}</span>
                    </motion.p>
                ))}
            </div>
            <TiltedImage />
        </div>
    );
}
