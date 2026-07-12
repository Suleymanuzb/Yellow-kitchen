// import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

// import required modules
import { Navigation } from "swiper/modules";

import bagel from "../../../public/specialFoods/bagel.png";
import burger from "../../../public/specialFoods/burger.png";
import chicken from "../../../public/specialFoods/chicken.png";
import fish from "../../../public/specialFoods/fish.png";
import fishChips from "../../../public/specialFoods/fishnchips.png";
import salads from "../../../public/specialFoods/vegan.png";
import pizza from "../../../public/specialFoods/pizza.png";
import pasta from "../../../public/specialFoods/raviolli.png";

const specialFoods = [
    {
        photo: bagel,
        name: "Bagel",
    },
    {
        photo: burger,
        name: "Burger",
    },
    {
        photo: chicken,
        name: "Chicken",
    },
    {
        photo: fish,
        name: "Fish",
    },
    {
        photo: fishChips,
        name: "Fish' Chips",
    },
    {
        photo: salads,
        name: "Salads",
    },
    {
        photo: pizza,
        name: "Pizza",
    },
    {
        photo: pasta,
        name: "Pasta",
    },
];

export default function SpecialFoodsSlider() {
    return (
        <>
            <Swiper
                navigation={true}
                modules={[Navigation]}
                className='mySwiper  pt-6! pb-16!' 
                spaceBetween={24}
                slidesPerView={7}
                breakpoints={{
                    320: { slidesPerView: 2 },
                    768: {slidesPerView: 4},
                    
                }}
            >
                {specialFoods.map((item, index) => {
                    return (
                        <SwiperSlide  key={index} className="shadow-md rounded overflow-hidden " >
                            <div
                                className='flex flex-col items-center justify-center w-full aspect-square'
                            >
                                <div className='w-[48px] h-[48px]'>
                                    <img
                                        className='w-full h-full object-cover'
                                        src={item.photo}
                                        alt={item.name}
                                    />
                                </div>
                                <div>
                                    <p className='text-[16px] text-[#313030]'>
                                        {item.name}
                                    </p>
                                </div>
                            </div>
                        </SwiperSlide>
                    );
                })}
            </Swiper>
        </>
    );
}
