import { Cpu, Image, PenTool, Square, Sparkles, ChevronDown } from 'lucide-react';
import { thumbnailStyles } from '../assets/assets';

const StyleSelector = ({ value, onChange, isOpen, setIsOpen }) => {
    const styleDescriptions = {
        'Bold & Graphic': 'High contrast, bold typography, striking visuals',
        'Minimalist': 'Clean, simple, lots of white space',
        'Photorealistic': 'Photo-based, natural looking',
        'Illustrated': 'Hand-drawn, artistic, creative',
        'Tech/Futuristic': 'Modern, sleek, tech-inspired',
    };

    const styleIcons = {
        'Bold & Graphic': <Sparkles className='size-4' />,
        'Minimalist': <Square className='size-4' />,
        'Photorealistic': <Image className='size-4' />,
        'Illustrated': <PenTool className='size-4' />,
        'Tech/Futuristic': <Cpu className='size-4' />,
    };

    return (
        <div className='relative space-y-3'>
            <label className='block text-sm font-medium text-zinc-300'>Thumbnail Style</label>

            <button type='button' onClick={() => setIsOpen(!isOpen)} className='flex w-full items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-left transition bg-white/5 text-zinc-200 hover:bg-white/10'>
                <div className='space-y-1'>
                    <div className='flex items-center gap-2 font-medium'>
                        {styleIcons[value]}
                        <span>{value}</span>
                    </div>
                </div>
                <ChevronDown className={`h-5 w-5 text-zinc-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <div className='absolute z-50 mt-1 w-full rounded-xl border border-white/12 bg-zinc-900 shadow-2xl overflow-hidden'>
                    {thumbnailStyles.map((style) => (
                        <button
                            key={style}
                            type='button'
                            onClick={() => {
                                onChange(style);
                                setIsOpen(false);
                            }}
                            className='flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-white/5'
                        >
                            <div className='mt-0.5 text-red-600'>{styleIcons[style]}</div>
                            <div>
                                <p className='font-medium text-sm'>{style}</p>
                                <p className='text-[11px] text-zinc-500 leading-tight'>{styleDescriptions[style]}</p>
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default StyleSelector;
