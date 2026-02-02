import SectionTitle from "../components/SectionTitle";
import { ArrowRight, Mail, User } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactSection() {
    return (
        <div className="px-4 md:px-16 lg:px-24 xl:px-32 scroll-mt-24" id="contact">
            <SectionTitle text1="Contact" text2="Grow your channel" text3="Have questions about our AI? Ready to scale your views? Let's talk." />
            
            <form onSubmit={(e) => e.preventDefault()} className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl mx-auto text-slate-300 mt-16 w-full' >
                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    <p className='mb-2 text-sm font-medium'>Your name</p>
                    <div className='flex items-center pl-3 rounded-lg border border-zinc-800 bg-zinc-900/50 focus-within:border-red-600 transition-colors'>
                        <User className='size-5 text-zinc-500' />
                        <input name='name' type="text" placeholder='Enter your name' className='w-full p-3 bg-transparent outline-none text-zinc-100 placeholder:text-zinc-600' />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                >
                    <p className='mb-2 text-sm font-medium'>Email address</p>
                    <div className='flex items-center pl-3 rounded-lg border border-zinc-800 bg-zinc-900/50 focus-within:border-red-600 transition-colors'>
                        <Mail className='size-5 text-zinc-500' />
                        <input name='email' type="email" placeholder='Enter your email' className='w-full p-3 bg-transparent outline-none text-zinc-100 placeholder:text-zinc-600' />
                    </div>
                </motion.div>

                <motion.div className='sm:col-span-2'
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                >
                    <p className='mb-2 text-sm font-medium'>Message</p>
                    <textarea name='message' rows={6} placeholder='Enter your message' className='focus:border-red-600 bg-zinc-900/50 resize-none w-full p-3 outline-none rounded-lg border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 transition-colors' />
                </motion.div>

                <motion.button type='submit' className='w-max flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-10 py-3 rounded-full font-bold transition-all active:scale-95 shadow-lg shadow-red-600/20'
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                >
                    Submit
                    <ArrowRight className="size-5" />
                </motion.button>
            </form>
        </div>
    );
}
