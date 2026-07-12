import { Icons } from "../../constants/Icons";
import appstore from "../../assets/appstore-gooplePlay/appstore.png";
import googlePlay from "../../assets/appstore-gooplePlay/googlePlay.png";

export const Footer = () => {
    return (
        <div className='bg-[#3f4255]'>
            <div className='container'>
                <div className='py-12'>
                    <div className='grid grid-cols-1 lg:flex lg:justify-between min-[450px]:grid-cols-2 max-[850px]:gap-10'>
                        <div>
                            {Icons.whiteLogoIcon}

                            <div className='border border-b-[#D4D7E5] mt-12 mb-12'></div>

                            <div className='flex items-center gap-2.25'>
                                <div className='w-19.5 h-6.75'>
                                    <img src={appstore} alt='google play' />
                                </div>
                                <div className='w-19.5 h-6.75'>
                                    <img src={googlePlay} alt='appstore' />
                                </div>
                            </div>
                        </div>

                        <div className='max-[850px]: flex flex-col items-center'>
                            <h1 className='font-semibold text-[24px] text-white mb-6 leading-8'>
                                About us
                            </h1>
                            <div className='text-[16px] text-[#D4D7E5] leading-5 max-[850px]: flex flex-col items-center'>
                                <p>Concept</p>
                                <p>Franchise</p>
                                <p>Business</p>
                                <p>Restaurant signup</p>
                                <p>For Investors</p>
                            </div>
                        </div>

                        <div className='flex flex-col items-center justify-center'>
                            <h1 className='font-semibold text-[24px] text-white mb-6 leading-8'>
                                Get help
                            </h1>
                            <div className='text-[16px] text-[#D4D7E5] leading-5 text-center'>
                                <p>Read FAQs</p>
                                <p>Restaurants</p>
                                <p>Specialities</p>
                                <p>Sign up to deliver</p>
                                <p>
                                    English{" "}
                                    <span>
                                        <Icons.downIcon />
                                    </span>
                                </p>
                            </div>
                        </div>

                        <div className='max-[850px]:flex flex-col items-center'>
                            <h1 className='font-semibold text-[24px] text-white mb-6 leading-8'>
                                Contact us
                            </h1>
                            <div className='text-[16px] text-[#D4D7E5] leading-5 max-[850px]: flex flex-col items-center'>
                                <p>Yellow kitchen Paris 11</p>
                                <p className='mb-4 max-[850px]:text-center'>
                                    69 avenue de la Republique 75011 <br />{" "}
                                    Paris
                                </p>
                                <p>0800 111 126</p>
                                <p>contact@yellowkitchens.com</p>
                            </div>
                        </div>
                    </div>

                    <div className='flex flex-col gap-4 items-center justify-between  border-white mt-12.25 md:flex-row '>
                        <div className='mt-5 flex items-center gap-6'>
                            <div>
                                <Icons.facebookIcon />
                            </div>
                            <div> {Icons.twitterIcon}</div>
                            <div>
                                {" "}
                                <Icons.instagramIcon />
                            </div>
                        </div>

                        <div className='flex items-center text-white gap-15 text-[12px]'>
                            <p className='font-bold'>Privacy Policy</p>
                            <p className='font-bold'>Terms</p>
                            <p>© 2020 Yellow kitchen</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
