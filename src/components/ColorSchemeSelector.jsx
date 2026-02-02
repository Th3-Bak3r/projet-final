import { colorSchemes } from '../assets/assets';

const ColorSchemeSelector = ({ value, onChange }) => {
    const selectedScheme = colorSchemes.find((s) => s.id === value);

    return (
        <div className='space-y-3'>
            <label className='block text-sm font-medium text-zinc-300'>Color Scheme</label>

            <div className='grid grid-cols-4 gap-3'>
                {colorSchemes.map((scheme) => (
                    <button 
                        key={scheme.id} 
                        type="button"
                        onClick={() => onChange(scheme.id)} 
                        className={`relative rounded-xl transition-all p-0.5 border-2 ${value === scheme.id ? 'border-red-600 scale-105 shadow-lg shadow-red-600/20' : 'border-transparent hover:border-white/20'}`} 
                        title={scheme.name}
                    >
                        <div className='flex h-10 rounded-lg overflow-hidden'>
                            {scheme.colors.map((color, i) => (
                                <div key={i} className='flex-1' style={{ backgroundColor: color }} />
                            ))}
                        </div>
                    </button>
                ))}
            </div>
            <p className='text-[10px] text-zinc-500 font-medium uppercase tracking-wider'>Selected: {selectedScheme?.name}</p>
        </div>
    );
};

export default ColorSchemeSelector;
