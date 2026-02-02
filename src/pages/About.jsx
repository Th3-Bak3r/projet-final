import { motion } from 'framer-motion';
import SoftBackdrop from '../components/SoftBackdrop';

export default function About() {
    return (
        <div className='relative'>
            <SoftBackdrop />
            <div className='pt-32 pb-20 px-6 md:px-16 lg:px-24 xl:px-32 max-w-6xl mx-auto'>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className='text-center mb-20'
                >
                    <h1 className='text-4xl md:text-6xl font-black bg-gradient-to-r from-white to-red-500 bg-clip-text text-transparent mb-6'>
                        The Future of Content Creation
                    </h1>
                    <p className='text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed'>
                        Thumblify is more than just a tool. It's your AI-powered partner in building a visual brand that captures attention and drives growth.
                    </p>
                </motion.div>

                <div className='grid md:grid-cols-2 gap-20 items-center'>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className='order-2 md:order-1'
                    >
                        <h2 className='text-3xl font-bold text-white mb-6'>Our Mission</h2>
                        <div className='space-y-6 text-zinc-400 leading-relaxed font-medium'>
                            <p>
                                We started Thumblify because we know the struggle. You spend hours filming and editing a perfect video, only to have it ignored because of a mediocre thumbnail.
                            </p>
                            <p>
                                Research shows that the thumbnail is the single most important factor in whether someone clicks on your video. Yet, it's often the last thing creators think about.
                            </p>
                            <p>
                                Our goal is to level the playing field. Whether you have 10 subscribers or 10 million, our AI gives you the power to create professional, high-CTR thumbnails in seconds.
                            </p>
                        </div>
                    </motion.div>
                    
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className='order-1 md:order-2 p-1 rounded-3xl bg-gradient-to-br from-red-500/50 to-zinc-800 shadow-2xl overflow-hidden'
                    >
                        <img 
                            src='https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=600' 
                            alt='AI Creation' 
                            className='rounded-[22px] w-full aspect-square object-cover'
                        />
                    </motion.div>
                </div>

                <div className='mt-40 grid sm:grid-cols-3 gap-8'>
                    {[
                        { title: 'Innovation', desc: 'Constantly evolving our models to stay ahead of feed trends.' },
                        { title: 'Simplicity', desc: 'Powerful technology hidden behind a beautiful, intuitive interface.' },
                        { title: 'Impact', desc: 'Focusing on results that grow your channel and your community.' }
                    ].map((value, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className='p-8 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-sm'
                        >
                            <h3 className='text-red-600 font-black uppercase tracking-widest text-xs mb-4'>{value.title}</h3>
                            <p className='text-white font-bold text-xl mb-2'>{value.title}</p>
                            <p className='text-zinc-500 text-sm leading-relaxed'>{value.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
