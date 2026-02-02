import { Download, Image as ImageIcon, Loader2 } from 'lucide-react';

const PreviewPanel = ({ thumbnail, isLoading, aspectRatio }) => {
    const aspectClasses = {
        '16:9': 'aspect-video',
        '1:1': 'aspect-square',
        '9:16': 'aspect-[9/16]',
    };

    const onDownload = () => {
        if (!thumbnail?.image_url) return;
        const link = document.createElement('a');
        link.href = thumbnail.image_url;
        link.download = `thumbnail-${Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        link.remove();
    };

    return (
        <div className='relative mx-auto w-full max-w-2xl'>
            <div className={`relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl ${aspectClasses[aspectRatio] || 'aspect-video'}`}>
                {/* Loading state */}
                {isLoading && (
                    <div className='absolute inset-0 flex flex-col items-center justify-center gap-4 bg-zinc-900/80 backdrop-blur-sm z-10'>
                        <Loader2 className='size-10 animate-spin text-red-600' />
                        <div className='text-center'>
                            <p className='text-sm font-bold text-zinc-100 uppercase tracking-widest'>AI is crafting...</p>
                            <p className='mt-1 text-xs text-zinc-500'>Bringing your vision to life</p>
                        </div>
                    </div>
                )}

                {/* Image preview */}
                {!isLoading && thumbnail?.image_url && (
                    <div className='group relative h-full w-full'>
                        <img src={thumbnail.image_url} alt={thumbnail.title} className='h-full w-full object-cover transition-transform duration-700 group-hover:scale-105' />

                        <div className='absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 flex-col gap-3'>
                             <button onClick={onDownload} type='button' className='flex items-center gap-2 rounded-full px-8 py-3 text-sm font-bold transition-all bg-red-600 text-white hover:bg-red-700 active:scale-95 shadow-xl shadow-red-600/20'>
                                <Download className='size-4' />
                                Download HD
                            </button>
                        </div>
                    </div>
                )}

                {/* Empty state */}
                {!isLoading && !thumbnail?.image_url && (
                    <div className='absolute inset-0 flex flex-col items-center justify-center gap-4 border-2 border-dashed border-white/10 bg-zinc-900/50'>
                        <div className='flex size-16 items-center justify-center rounded-full bg-white/5'>
                            <ImageIcon className='size-8 text-zinc-600' />
                        </div>

                        <div className='px-4 text-center'>
                            <p className='text-zinc-200 font-medium'>Ready to generate?</p>
                            <p className='mt-1 text-xs text-zinc-500'>Your masterpiece will appear here</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PreviewPanel;
