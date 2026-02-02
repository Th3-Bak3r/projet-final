const SoftBackdrop = () => {
    return (
        <div className='fixed inset-0 -z-[1] pointer-events-none'>
            <div className='absolute left-1/2 top-20 -translate-x-1/2 w-[980px] h-[460px] bg-gradient-to-tr from-red-600/10 to-transparent rounded-full blur-[120px]' />
            <div className='absolute right-12 bottom-10 w-[420px] h-[220px] bg-gradient-to-bl from-red-900/10 to-transparent rounded-full blur-[100px]' />
        </div>
    );
};

export default SoftBackdrop;
