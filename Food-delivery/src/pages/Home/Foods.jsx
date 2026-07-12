// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";

import food1 from "../../../public/foods/foodImages/Photo-base.png";
import foodLogo1 from "../../../public/foods/foodLogos/group29.png";

import food2 from "../../../public/foods/foodImages/Photo-base2.png";
import foodLogo2 from "../../../public/foods/foodLogos/Union2.png";

import food3 from "../../../public/foods/foodImages/Photo-base3.png";
import foodLogo3 from "../../../public/foods/foodLogos/Union3.png";

import food4 from "../../../public/foods/foodImages/Photo-base4.png";
import foodLogo4 from "../../../public/foods/foodLogos/Union.png";

const restaurants = [
    {
        mainImage: food1,
        logo: foodLogo1,
    },
    {
        mainImage: food2,
        logo: foodLogo2,
    },
    {
        mainImage: food3,
        logo: foodLogo3,
    },
    {
        mainImage: food4,
        logo: foodLogo4,
    },
];

export default function App() {
    return (
        <>
            <Swiper 
                spaceBetween={24}
                watchSlidesProgress={true}
                slidesPerView={4}
                className='mySwiper pt-6! pb-16!'
                breakpoints={{
                    320: { slidesPerView: 1 },
                    768: { slidesPerView: 3 },
                    1024: { slidesPerView: 4 },
                }}
            >
                {restaurants.map((item) => {
                    return (
                        <SwiperSlide className="shadow-md rounded overflow-hidden">
                            <div className='flex flex-col items-center justify-center w-full aspect-square border'>
                                <div className='w-full aspect-video'>
                                    <img
                                        className='object-cover size-full'
                                        src={item.mainImage}
                                        alt=''
                                    />
                                </div>
                                <div className='flex-1 flex items-center justify-center bg-white'>
                                    <img className='w-3/5 h-full object-contain' src={item.logo} alt='' />
                                </div>
                            </div>

                        </SwiperSlide>
                    );
                })}

                <SwiperSlide>Slide 5</SwiperSlide>
                <SwiperSlide>Slide 6</SwiperSlide>
                <SwiperSlide>Slide 7</SwiperSlide>
                <SwiperSlide>Slide 8</SwiperSlide>
                <SwiperSlide>Slide 9</SwiperSlide>
            </Swiper>
        </>
    );
}
