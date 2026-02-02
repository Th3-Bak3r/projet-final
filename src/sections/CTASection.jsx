import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function CTASection() {
    const navigate = useNavigate();

    return (
        <motion.div className="max-w-5xl py-16 mt-40 md:pl-20 md:w-full max-md:mx-4 md:mx-auto flex flex-col md:flex-row max-md:gap-6 items-center justify-between text-left bg-gradient-to-b from-red-900 to-red-950 rounded-2xl p-6 text-white"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
        >
            <div>
                <motion.h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-red-600 text-transparent bg-clip-text"
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                >
                    Ready to go viral?
                </motion.h1>
                <motion.p className="text-red-100/80 text-lg mt-2 font-medium"
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, damping: 70, mass: 1 }}
                >
                    Join thousands of creators using AI to boost their CTR.
                </motion.p>
            </div>
            <motion.button onClick={()=> navigate('/generate')} className="px-12 py-3 text-zinc-900 bg-white hover:bg-zinc-100 rounded-full text-sm font-bold shadow-xl active:scale-95 transition-all mt-4"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
            >
                Generate Free Thumbnail
            </motion.button>
        </motion.div>
    );
}
