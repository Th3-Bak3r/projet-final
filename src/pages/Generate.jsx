import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { colorSchemes, dummyThumbnails } from '../assets/assets';
import SoftBackdrop from '../components/SoftBackdrop';
import AspectRatioSelector from '../components/AspectRatioSelector';
import StyleSelector from '../components/StyleSelector';
import ColorSchemeSelector from '../components/ColorSchemeSelector';
import PreviewPanel from '../components/PreviewPanel';
import { useAuth } from '../context/AuthContext';
import { persistence } from '../utils/persistence';
import toast from 'react-hot-toast';

const Generate = () => {
    const { id } = useParams();
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const { isLoggedIn, user } = useAuth();

    const [title, setTitle] = useState('');
    const [additionalDetails, setAdditionalDetails] = useState('');
    const [thumbnail, setThumbnail] = useState(null);
    const [loading, setLoading] = useState(false);
    const [aspectRatio, setAspectRatio] = useState('16:9');
    const [colorSchemeId, setColorSchemeId] = useState(colorSchemes[0].id);
    const [style, setStyle] = useState('Bold & Graphic');
    const [styleDropdownOpen, setStyleDropdownOpen] = useState(false);

    const handleGenerate = () => {
        if (!isLoggedIn) return toast.error('Please login to generate thumbnails');
        if (!title.trim()) return toast.error('Title is required');
        
        setLoading(true);
        setThumbnail(null);

        // Simulate local generation
        setTimeout(async () => {
            const randomThumb = dummyThumbnails[Math.floor(Math.random() * dummyThumbnails.length)];
            const newThumbnail = {
                _id: Math.random().toString(36).substr(2, 9),
                title: title,
                user_prompt: additionalDetails,
                style: style,
                aspect_ratio: aspectRatio,
                color_scheme: colorSchemeId,
                image_url: randomThumb.image_url,
                createdAt: new Date().toISOString(),
                userId: user.email // use email as ID for simple mock
            };

            // Save using persistence utility (Handles both API and LocalStorage fallback)
            await persistence.save('/api/generations', 'thumblify_generations', newThumbnail, true);

            setThumbnail(newThumbnail);
            setLoading(false);
            toast.success('Thumbnail generated successfully!');
            navigate(`/generate/${newThumbnail._id}`);
        }, 3000);
    };

    const fetchThumbnail = async () => {
        const myGenerations = await persistence.get('/api/generations', 'thumblify_generations');
        const found = myGenerations.find(t => t._id === id);
        if (found) {
            setThumbnail(found);
            setTitle(found.title);
            setAdditionalDetails(found.user_prompt || '');
            setAspectRatio(found.aspect_ratio);
            setStyle(found.style);
            setColorSchemeId(found.color_scheme);
        } else {
            toast.error('Thumbnail not found');
            navigate('/generate');
        }
    };

    useEffect(() => {
        if (id) {
            fetchThumbnail();
        } else {
            setThumbnail(null);
            setTitle('');
            setAdditionalDetails('');
        }
    }, [id, pathname]);

    useEffect(() => {
        if (!isLoggedIn) {
            navigate('/login');
        }
    }, [isLoggedIn, navigate]);

    return (
        <div className='relative'>
            <SoftBackdrop />
            <div className="fixed top-1/4 left-1/4 size-96 bg-red-600/20 blur-[200px] pointer-events-none -z-10 rounded-full mix-blend-screen"></div>
            <div className="fixed bottom-1/4 right-1/4 size-96 bg-red-600/10 blur-[200px] pointer-events-none -z-10 rounded-full mix-blend-screen"></div>
            <div className='pt-24 min-h-screen'>
                <main className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28 lg:pb-8'>
                    <div className='grid lg:grid-cols-[400px_1fr] gap-8'>
                        {/* LEFT PANEL */}
                        <div className={`space-y-6 ${id ? 'opacity-70 pointer-events-none' : ''}`}>
                            <div className='p-6 rounded-2xl bg-zinc-900/50 backdrop-blur-xl border border-white/10 shadow-2xl space-y-6'>
                                <div>
                                    <h2 className='text-xl font-bold text-zinc-100 mb-1 leading-tight'>Create Your Masterpiece</h2>
                                    <p className='text-xs text-zinc-500 font-medium uppercase tracking-wider'>Describe your vision and let AI work magic</p>
                                </div>

                                <div className='space-y-5'>
                                    {/* TITLE INPUT */}
                                    <div className='space-y-2'>
                                        <label className='block text-sm font-medium text-zinc-300'>Title or Topic</label>
                                        <input type='text' value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} placeholder='e.g., 10 Tips for Better Sleep' className='w-full px-4 py-3 rounded-xl border border-white/10 bg-black/40 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-red-500 transition-colors text-sm' />
                                        <div className='flex justify-end'>
                                            <span className='text-[10px] text-zinc-600 font-bold'>{title.length}/100</span>
                                        </div>
                                    </div>
                                    
                                    <AspectRatioSelector value={aspectRatio} onChange={setAspectRatio} />

                                    <StyleSelector value={style} onChange={setStyle} isOpen={styleDropdownOpen} setIsOpen={setStyleDropdownOpen} />

                                    <ColorSchemeSelector value={colorSchemeId} onChange={setColorSchemeId} />

                                    <div className='space-y-2'>
                                        <label className='block text-sm font-medium text-zinc-300'>
                                            Additional Prompts <span className='text-zinc-500 text-xs font-normal'>(optional)</span>
                                        </label>
                                        <textarea value={additionalDetails} onChange={(e) => setAdditionalDetails(e.target.value)} rows={3} placeholder='Add specific elements, mood, or style...' className='w-full px-4 py-3 rounded-xl border border-white/10 bg-black/40 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-red-500 transition-colors resize-none text-sm' />
                                    </div>
                                </div>

                                {/* BUTTON */}
                                {!id && (
                                    <button 
                                        onClick={handleGenerate} 
                                        disabled={loading}
                                        className='w-full py-4 rounded-xl font-bold bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-lg shadow-red-600/20 text-white mt-4'
                                    >
                                        {loading ? 'Processing...' : 'Generate Thumbnail'}
                                    </button>
                                )}
                                
                                {id && (
                                     <button 
                                     onClick={() => navigate('/generate')} 
                                     className='w-full py-3 rounded-xl font-bold bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition-all active:scale-95'
                                 >
                                     Create Another
                                 </button>
                                )}
                            </div>
                        </div>
                        {/* RIGHT PANEL */}
                        <div className='lg:sticky lg:top-24 h-fit'>
                            <div className='p-6 rounded-2xl bg-zinc-900/50 backdrop-blur-xl border border-white/10 shadow-2xl'>
                                <h2 className='text-lg font-bold text-zinc-100 mb-6'>Live Preview</h2>
                                <PreviewPanel thumbnail={thumbnail} isLoading={loading} aspectRatio={aspectRatio} />
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Generate;
