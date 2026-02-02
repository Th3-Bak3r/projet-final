import { motion } from 'framer-motion';

export default function SectionTitle({ text1, text2, text3 }) {
    return (
        <>
            <motion.p
                className='text-center font-bold text-red-600 mt-28 px-8 py-2 rounded-full bg-red-600/10 border border-red-600/20 w-max mx-auto text-xs uppercase tracking-widest'
                initial={{ y: 120, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 320, damping: 70, mass: 1 }}
            >
                {text1}
            </motion.p>
            <motion.h3 className='text-3xl font-semibold text-center mx-auto mt-4' initial={{ y: 120, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 280, damping: 70, mass: 1 }}>
                {text2}
            </motion.h3>
            <motion.p className='text-slate-300 text-center mt-2 max-w-xl mx-auto' initial={{ y: 120, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 240, damping: 70, mass: 1 }}>
                {text3}
            </motion.p>
        </>
    );
}
