import backgroundImage from "../assets/bg.png";

export const CircularNumbers = () => {
    return (
        <>
            <section className='my-18'>
                <div
                    style={{ backgroundImage: `url(${backgroundImage})` }}
                    className='bg-no-repeat bg-cover py-52.5 '
                >
                    {/* container for circulars */}
                    <div className='container'>
                        <div className='flex items-center justify-center'>
                            {/* each */}
                            <div className='grid grid-cols-2 gap-20  md:grid-cols-4'>
                                <div className='relative z-1 flex flex-col items-center gap-6'>
                                    <div className=' border border-solid border-[#B79C10] w-20 h-20 rounded-full flex items-center justify-center z-10 md:w-30 md:h-30'>
                                        <p className='text-[58px] font-700'>
                                            1
                                        </p>
                                    </div>
                                    {/* background yellow */}
                                    <div className='absolute -z-1 bg-[#FFE145] w-20 h-20 rounded-full top-5 md:w-30 md:h-30'></div>
                                    <div className='md:top-41 md:left-8 lg:top-40 lg:left-8'>
                                        <p>kitchen</p>
                                    </div>
                                </div>

                                {/* each */}
                                <div className='relative z-1 flex flex-col items-center gap-6'>
                                    <div className=' border border-solid border-[#B79C10] w-20 h-20 rounded-full flex items-center justify-center z-10 md:w-30 md:h-30'>
                                        <p className='text-[58px] font-700'>
                                            11
                                        </p>
                                    </div>
                                    {/* background yellow */}
                                    <div className='absolute -z-1 bg-[#FFE145] w-20 h-20 rounded-full top-5 md:w-30 md:h-30'></div>
                                    <div className='md:top-41 md:left-8 lg:top-40 lg:left-8'>
                                        <p>specialties</p>
                                    </div>
                                </div>

                                {/* each */}
                                <div className='relative z-1 flex flex-col items-center gap-6'>
                                    <div className=' border border-solid border-[#B79C10] w-20 h-20 rounded-full flex items-center justify-center z-10 md:w-30 md:h-30'>
                                        <p className='text-[58px] font-700'>
                                            11
                                        </p>
                                    </div>
                                    {/* background yellow */}
                                    <div className='absolute -z-1 bg-[#FFE145] w-20 h-20 rounded-full top-5 md:w-30 md:h-30'></div>
                                    <div className='md:top-41 md:left-8 lg:top-40 lg:left-8'>
                                        <p>restaurants</p>
                                    </div>
                                </div>

                                {/* each */}
                                <div className='relative z-1 flex flex-col items-center gap-6'>
                                    <div className=' border border-solid border-[#B79C10] w-20 h-20 rounded-full flex items-center justify-center z-10 md:w-30 md:h-30'>
                                        <p className='text-[58px] font-700'>
                                            1
                                        </p>
                                    </div>
                                    {/* background yellow */}
                                    <div className='absolute -z-1 bg-[#FFE145] w-20 h-20 rounded-full top-5 md:w-30 md:h-30'></div>
                                    <div className='md:top-41 md:left-8 lg:top-40 lg:left-8'>
                                        <p>transport costs</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};
