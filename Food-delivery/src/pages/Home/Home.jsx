import mainPhoto from "../../../public/Photo-plate.png";
import smallPhoto from "../../../public/rucola-png.png";

import timeEat from "../../../public/time-eat.png";
import paris from "../../../public/paris.png";
import delivery from "../../../public/delivery.png";
import Foods from "./Foods";
import { Icons } from "../../constants/Icons";
import SpecialFoodsSlider from "./specialFoods";
import { MapSection } from "./MapSection";
import { InstagramPart } from "./InstagramPart";
import { Footer } from "./Footer";

export const Home = () => {
    return (
        <>
            {/* hero section */}
            <section className='lg:relative lg:pb-32'>
                <div className='container'>
                    <div className='flex flex-col items-center mt-6.25 lg:flex-row lg:gap-5 lg:justify-between'>
                        <div className='flex flex-col items-center lg:flex-col lg"justify-center lg:gap-10  lg:mt-30 lg:pb-7.5'>
                            <h1 className='font-semibold text-center text-[24px] text-[#3F4255]    sm:text-[25px] md:text-[40px] lg:text-[58px]'>
                                Your Food court <br /> at home
                            </h1>

                            <div className='flex  gap-2 mt-2 lg:flex-row lg:gap-6 lg:mt-26'>
                                <div className='w-18.75 h-18.75 text-[10px] border p-3 sm:w-25 sm:h-25 lg:w-29.5 lg:h-18 lg:border-2 border-[#FFE145] rounded-xs lg:leading-4 text-4 font-semibold text-[#3F4255]'>
                                    <p className='text-[11px] md:text-[14px] lg:text-[16px] text-center font-semibold text-[#3F4255] pt-3'>
                                        Delivery
                                    </p>
                                    <p className='text-[9px] md:text-[14px] lg:text-[14px] text-center text-[#3F4255]'>
                                        Order in
                                    </p>
                                </div>

                                <div className='w-18.75 h-18.75 text-[10px] border p-3 sm:w-25 sm:h-25 lg:w-29.5 lg:h-18 lg:border-2 border-[#FFE145] rounded-xs lg:leading-4'>
                                    <p className='text-[11px] md:text-[14px] lg:text-[16px] text-center font-semibold text-[#3F4255] pt-3'>
                                        Takeout
                                    </p>
                                    <p className='text-[9px] md:text-[14px] lg:text-[14px] text-center text-[#3F4255]'>
                                        Grab and go
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className='flex items-center justify-center my-7.5 lg:relative'>
                                <img
                                    className='w-60 h-60 sm:h-75 sm:w-80  md:w-112.5 md:h-112.5 lg:w-162 lg:h-162'
                                    src={mainPhoto}
                                />
                                <img
                                    className='hidden lg:block lg:absolute lg:bottom-11 lg:-left-20 lg:w-30.5 lg:h-41.5'
                                    src={smallPhoto}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className='flex flex-col items-center justify-center p-4 gap-6 shadow-[0_0_8px_0_rgba(0,0,0,0.2)] lg:flex-row lg:w-max  lg:pr-6.25'>
                    <div className='flex flex-col gap-5 text-[11px] lg:flex-row '>
                        <div className='flex items-center gap-3  lg:flex lg:items-center lg:gap-4 lg:py-6 lg:pl-23'>
                            <img src={timeEat} alt='' className='w-8 h-8' />
                            <p>
                                delivery in all paris <br /> in less than 30
                                minutes
                            </p>
                        </div>

                        <div className='flex items-center gap-3  lg:flex lg:items-center lg:gap-4 lg:ml-11.5 lg:mr-9.75'>
                            <img
                                src={delivery}
                                alt=''
                                className='w-8 h-8 md:h-10 md:w-10'
                            />
                            <p>
                                Free delivery <br />
                                from 29 euros
                            </p>
                        </div>

                        <div className='flex items-center gap-3  lg:flex lg:gap-4 lg:items-center'>
                            <img
                                src={paris}
                                alt=''
                                className='w-8 h-8 md:h-10 md:w-10'
                            />
                            <p>
                                Only fresh <br /> and French products
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            {/* /hero section */}

            {/* Restaurants menu setion */}
            <section className=' leading-16 mt-12 mb-18'>
                <div className='container'>
                    <div className='flex items-center justify-between lg:flex lg:justify-between lg:items-center lg:mb-12'>
                        <div className=''>
                            <h1 className='text-[16px] text-[#3F4255] lg:text-[36px] lg:leading-16  lg:mb-12'>
                                Restaurants
                            </h1>
                        </div>

                        <div className=''>
                            <a
                                href='#!'
                                className='border-none py-1 px-2 text-[12px] rounded-sm text-[#9093a6] bg-[#E3E7F2] lg:text-[16px]  lg:px-6'
                            >
                                show all
                            </a>
                        </div>
                    </div>

                    <Foods />
                </div>
            </section>
            {/* /Restaurants menu setion */}

            {/* Nearest Restaurants */}
            <section className='flex items-center justify-center py-7 bg-[#F2F4FA] lg:py-20 lg:px-43'>
                <div className='flex flex-col items-center gap-5 lg:flex-row lg:items-center lg:gap-20'>
                    <div className='flex flex-col gap-5 text-center'>
                        <h1 className='font-semibold text-[22px]  text-[#3F4255] lg:text-[36px]  '>
                            Your nearest restaurants
                        </h1>
                        <p className='font-normal text-[13px] leading-6  text-[#3F4255] md:text-[16px] lg:text-[18px]'>
                            Each kitchen works with its own delivery area <br />
                            to deliver food to you as soon as possible
                        </p>
                    </div>

                    <div className='flex relative items-center gap-1 lg:flex lg:items-center lg:gap-1 lg:relative'>
                        <span className='absolute  lg:absolute lg:left-3'>
                            <Icons.locationIcon />
                        </span>

                        <input
                            type='text'
                            placeholder='enter delivery address'
                            className='py-2 pl-7 pr-4  outline-none bg-[#FFFF] rounded-md lg:py-6 lg:pl-12 lg:pr-4 lg:outline-none lg:leading-6'
                        />

                        <button className='py-2 px-4  lg:py-6.5 lg:px-6 lg:text-[16px] text-[#B79C10] bg-[#FFE145] rounded-sm'>
                            send
                        </button>
                    </div>
                </div>
            </section>
            {/* /Nearest Restaurants */}

            {/* Specialities */}
            <section className='mt-18'>
                <div className='container'>
                    <div className='flex items-center justify-between lg:flex lg:justify-between lg:items-center lg:mb-12'>
                        <div className='pt-8.75'>
                            <h1 className='text-[16px] md:text-[22px] lg:text-[36px] leading-16 text-[#3F4255] mb-12'>
                                Specialities
                            </h1>
                        </div>

                        <a href='#!'>
                            <button className='py-1 px-2 rounded-sm text-[12px] text-[#9093A6] bg-[#E3E7F2] md:text-[19px] md:py-2 px-4 lg:py-3.5 lg:px-6 '>
                                show all
                            </button>
                        </a>
                    </div>

                    <SpecialFoodsSlider />
                </div>
            </section>
           
            
            

        </>
    );
};
