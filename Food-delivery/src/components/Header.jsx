import { Icons } from "../constants/Icons";
import ModalDrawer from "./Modal";





export const Header = () => {
    return (
        <>
            <header className='py-4 border-b border-[#D4D7E5]'>
                <div className='container'>
                    <div className='flex items-center lg:items-center lg:justify-between'>
                        <div className='mt-[10px] w-[50px] h-[50px] lg:h-full w-full'>
                            <Icons.LogoIcon />
                        </div>

                        <div className='flex md:items-center md:gap-12 lg:items-center lg:gap-12'>
                            <div className='hidden md:flex items-center gap-1.25'>
                                <span>
                                    <Icons.UserIcon />
                                </span>
                                <p className='whitespace-nowrap md:text-[12px] lg:text-[16px] font-semibold text-[#9093A6]'>
                                    Log in
                                </p>
                            </div>
                            <div className='hidden md:flex lg:flex lg:items-center lg:gap-[2px]'>
                                <span>
                                    <Icons.CartICon />
                                </span>
                                <p>0</p>
                            </div>

                           <ModalDrawer/>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};
