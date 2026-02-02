import { RectangleHorizontal, RectangleVertical, Square } from 'lucide-react';
import { aspectRatios } from '../assets/assets';

const AspectRatioSelector = ({ value, onChange }) => {
    const iconMap = {
        '16:9': <RectangleHorizontal className='size-5' />,
        '1:1': <Square className='size-5' />,
        '9:16': <RectangleVertical className='size-5' />,
    };

    return (
        <div className='space-y-3'>
            <label className='block text-sm font-medium text-zinc-300'>Aspect Ratio</label>

            <div className='flex flex-wrap gap-2'>
                {aspectRatios.map((ratio) => {
                    const selected = value === ratio;

                    return (
                        <button key={ratio} type='button' onClick={() => onChange(ratio)} className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-all ${selected ? 'bg-red-600/20 border-red-600 text-red-100 shadow-lg shadow-red-600/10' : 'bg-black/20 border-white/10 text-zinc-400 hover:bg-white/5 hover:border-white/20'}`}>
                            {iconMap[ratio]}
                            <span className='tracking-widest'>{ratio}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default AspectRatioSelector;
