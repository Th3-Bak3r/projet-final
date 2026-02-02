import SectionTitle from "../components/SectionTitle"
import { pricingData } from "../data/pricing";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function PricingSection() {
    return (
        <div id="pricing" className="px-4 md:px-16 lg:px-24 xl:px-32">
            <SectionTitle text1="Pricing" text2="Simple Pricing" text3="Choose the plan that fits your creation schedule. Cancel anytime." />

            <div className="flex flex-wrap items-center justify-center gap-8 mt-20">
                {pricingData.map((plan, index) => (
                    <motion.div key={index} className={`w-72 text-center border border-red-900/10 p-6 pb-16 rounded-xl ${plan.mostPopular ? 'bg-zinc-900 relative shadow-2xl shadow-red-600/5 border-red-600/30' : 'bg-red-950/5'}`}
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        {plan.mostPopular && (
                            <p className="absolute px-3 text-[10px] font-bold uppercase tracking-wider -top-3 left-1/2 -translate-x-1/2 py-1 bg-red-600 rounded-full text-white">Most Popular</p>
                        )}
                        <p className="font-semibold text-lg text-zinc-100">{plan.name}</p>
                        <h1 className="text-4xl font-bold mt-2 text-white">${plan.price}<span className="text-zinc-500 font-normal text-sm">/{plan.period}</span></h1>
                        <ul className="list-none text-zinc-400 mt-8 space-y-3 text-sm text-left px-2">
                            {plan.features.map((feature, featureIndex) => (
                                <li key={featureIndex} className="flex items-start gap-2">
                                    <Check className="size-4 text-red-600 mt-0.5 shrink-0" />
                                    <p>{feature}</p>
                                </li>
                            ))}
                        </ul>
                        <button type="button" className={`w-full py-3 rounded-lg font-bold mt-10 transition-all active:scale-95 ${plan.mostPopular ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700'}`}>
                            Get Started
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
