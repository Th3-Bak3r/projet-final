import { useEffect, useState } from 'react';
import SoftBackdrop from '../components/SoftBackdrop';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Download, Trash2, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { persistence } from '../utils/persistence';
import toast from 'react-hot-toast';

const MyGeneration = () => {
    const { isLoggedIn, user } = useAuth();
    const navigate = useNavigate();

    const aspectRatioClassMap = {
        '16:9': 'aspect-video',
        '1:1': 'aspect-square',
        '9:16': 'aspect-[9/16]',
    };

    const [thumbnails, setThumbnails] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchThumbnails = async () => {
        setLoading(true);
        try {
            const allGenerations = await persistence.get('/api/generations', 'thumblify_generations');
            const userGenerations = allGenerations.filter(t => t.userId === user?.email);
            setThumbnails(userGenerations);
        } catch (error) {
            console.error('Error fetching thumbnails:', error);
            toast.error('Failed to load your creations');
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = (image_url) => {
        const link = document.createElement('a');
        link.href = image_url;
        link.download = `thumbnail-${Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        link.remove();
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this thumbnail?');
        if (!confirmDelete) return;

        await persistence.remove('/api/generations', 'thumblify_generations', id);
        
        setThumbnails(thumbnails.filter((t) => t._id !== id));
        toast.success('Deleted successfully');
    };

    useEffect(() => {
        if (isLoggedIn) {
            fetchThumbnails();
        } else {
            navigate('/login');
        }
    }, [isLoggedIn, navigate]);

    return (
        <div className='relative'>
            <SoftBackdrop />
            <div className='mt-32 min-h-screen px-6 md:px-16 lg:px-24 xl:px-32 pb-20'>
                {/* HEADER */}
                <div className='mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6'>
                    <div>
                        <h1 className='text-3xl font-bold text-white'>My Creations</h1>
                        <p className='text-sm text-zinc-500 mt-2 font-medium uppercase tracking-wider'>Your personal gallery of AI-generated designs</p>
                    </div>
                    <button onClick={() => navigate('/generate')} className='bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-red-600/20'>
                        Create New
                    </button>
                </div>

                {/* LOADING */}
                {loading && (
                    <div className='flex flex-col items-center justify-center py-20 opacity-50'>
                        <Loader2 className='size-10 animate-spin text-red-600 mb-4' />
                        <p className='text-zinc-500 font-medium'>Fetching your designs...</p>
                    </div>
                )}

                {/* EMPTY STATE */}
                {!loading && thumbnails.length === 0 && (
                    <div className='text-center py-32 bg-zinc-900/30 rounded-3xl border border-white/5 border-dashed'>
                        <div className='size-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4'>
                            <Trash2 className='size-8 text-zinc-700' />
                        </div>
                        <h3 className='text-xl font-bold text-zinc-300'>Nothing here yet</h3>
                        <p className='text-sm text-zinc-500 mt-2 max-w-xs mx-auto'>Start your journey by generating your first AI thumbnail!</p>
                        <button onClick={() => navigate('/generate')} className='mt-6 text-red-600 font-bold hover:text-red-500 transition-colors uppercase text-xs tracking-widest'>
                            Get Started &rarr;
                        </button>
                    </div>
                )}

                {/* GRID */}
                {!loading && thumbnails.length > 0 && (
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                        {thumbnails.map((thumb) => {
                            const aspectClass = aspectRatioClassMap[thumb.aspect_ratio || '16:9'];

                            return (
                                <div key={thumb._id} className='group relative rounded-2xl bg-zinc-900/50 border border-white/10 overflow-hidden transition-all hover:border-red-600/50 hover:shadow-2xl hover:shadow-red-600/5'>
                                    {/* IMAGE */}
                                    <div 
                                        onClick={() => navigate(`/generate/${thumb._id}`)}
                                        className={`relative cursor-pointer overflow-hidden ${aspectClass} bg-black`}
                                    >
                                        <img src={thumb.image_url} alt={thumb.title} className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' />
                                        <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center'>
                                            <span className='text-white text-xs font-bold uppercase tracking-widest'>View Details</span>
                                        </div>
                                    </div>

                                    {/* CONTENT */}
                                    <div className='p-5 space-y-4'>
                                        <h3 className='text-[15px] font-bold text-zinc-100 line-clamp-1 leading-tight'>{thumb.title}</h3>
                                        <div className='flex flex-wrap gap-2'>
                                            <span className='px-2 py-1 rounded-md bg-white/5 text-[10px] text-zinc-400 font-bold uppercase tracking-tighter'>{thumb.style}</span>
                                            <span className='px-2 py-1 rounded-md bg-white/5 text-[10px] text-zinc-400 font-bold uppercase tracking-tighter'>{thumb.aspect_ratio}</span>
                                        </div>
                                        
                                        <div className='flex items-center justify-between pt-2 border-t border-white/5'>
                                            <p className='text-[11px] text-zinc-500 font-medium'>{new Date(thumb.createdAt).toLocaleDateString()}</p>
                                            <div className='flex gap-2' onClick={(e) => e.stopPropagation()}>
                                                <button onClick={() => handleDelete(thumb._id)} className='p-2 rounded-lg bg-zinc-800 text-zinc-400 hover:text-red-500 hover:bg-red-500/10 transition-all'>
                                                    <Trash2 className='size-4' />
                                                </button>
                                                <button onClick={() => handleDownload(thumb.image_url)} className='p-2 rounded-lg bg-zinc-800 text-zinc-400 hover:text-red-600 hover:bg-red-600/10 transition-all'>
                                                    <Download className='size-4' />
                                                </button>
                                                <Link target='_blank' to={`/preview?thumbnail_url=${thumb.image_url}&title=${thumb.title}`} className='p-2 rounded-lg bg-zinc-800 text-zinc-400 hover:text-blue-500 hover:bg-blue-500/10 transition-all'>
                                                    <ArrowUpRight className='size-4' />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyGeneration;
