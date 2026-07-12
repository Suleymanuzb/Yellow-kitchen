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
                        <div className='relative max-[370px]:-left-10 min-[660px]:left-15 min-[730px]:left-20 min-[850px]:left-40 min-[950px]:left-50 lg:left-75'>
                            {/* each */}
                            <div className='relative'>
                                <div className='absolute -top-50 left-20 sm:-top-20 md:left-0'>
                                    {/* yellow line */}
                                    <div className='absolute top-3 border border-solid border-[#B79C10] w-20 h-20 rounded-full flex items-center justify-center z-10 md:w-30 md:h-30'>
                                        <p className='text-[58px] font-700'>
                                            1
                                        </p>
                                    </div>
                                    {/* background yellow */}
                                    <div className='absolute bg-[#FFE145] w-20 h-20 rounded-full top-10 md:w-30 md:h-30'></div>
                                    <div className='absolute top-30 left-3 md:top-41 md:left-8 lg:top-40 lg:left-8'>
                                        <p>kitchen</p>
                                    </div>
                                </div>
                            </div>

                            {/* each */}
                            <div className='relative'>
                                <div className='absolute top-1 left-20 sm:-top-20 sm:left-50 md:left-40'>
                                    {/* yellow line */}
                                    <div className='absolute top-3 border border-solid border-[#B79C10] w-20 h-20 rounded-full flex items-center justify-center z-10 md:w-30 md:h-30'>
                                        <p className='text-[58px] font-700'>
                                            11
                                        </p>
                                    </div>
                                    {/* background yellow */}
                                    <div className='absolute bg-[#FFE145] w-20 h-20 rounded-full top-10 md:w-30 md:h-30'></div>
                                    <div className='absolute top-30 left-3 md:top-41 md:left-8 lg:top-40 lg:left-6'>
                                        <p>specialties</p>
                                    </div>
                                </div>
                            </div>

                            {/* each */}
                            <div className='relative'>
                                <div className='absolute -top-50 left-55 min-[490px]:left-70 min-[540px]:left-90 min-[600px]:left-100 sm:-top-20 sm:left-80 md:left-80'>
                                    {/* yellow line */}
                                    <div className='absolute top-3 border border-solid border-[#B79C10] w-20 h-20 rounded-full flex items-center justify-center z-10 md:w-30 md:h-30'>
                                        <p className='text-[58px] font-700'>
                                            11
                                        </p>
                                    </div>
                                    {/* background yellow */}
                                    <div className='absolute bg-[#FFE145] w-20 h-20 rounded-full top-10 md:w-30 md:h-30'></div>
                                    <div className='absolute top-30 left-2 md:top-41 md:left-6 lg:top-40 lg:left-6'>
                                        <p>restaurants</p>
                                    </div>
                                </div>
                            </div>

                            {/* each */}
                            <div className='relative'>
                                <div className='absolute top-0 left-55 min-[490px]:left-70 min-[540px]:left-90 min-[600px]:left-100 sm:-top-20 sm:left-110 md:left-120'>
                                    {/* yellow line */}
                                    <div className='absolute top-3 border border-solid border-[#B79C10] w-20 h-20 rounded-full flex items-center justify-center z-10 md:w-30 md:h-30'>
                                        <p className='text-[58px] font-700'>
                                            1
                                        </p>
                                    </div>
                                    {/* background yellow */}
                                    <div className='absolute bg-[#FFE145] w-20 h-20 rounded-full top-10 md:w-30 md:h-30'></div>
                                    <div className='absolute top-30 left-0 md:top-41 md:left-3 lg:top-40 lg:left-3'>
                                        <p className='whitespace-nowrap'>
                                            transport costs
                                        </p>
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
