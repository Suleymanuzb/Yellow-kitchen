import React from "react";
import { Drawer } from "antd";
import { Icons } from "../constants/Icons";

const ModalDrawer = () => {
    const [open, setOpen] = React.useState(false);
    // const showLoading = () => {
    //     setOpen(true);

    return (
        <>
            <div
                className='w-12 h-12 bg-[#FFFF] rounded-[25px] flex items-center justify-center cursor-pointer'
                onClick={() => {
                    setOpen(true);
                }}
            >
                <Icons.burgerIcon />
            </div>
            <Drawer
                closable
                destroyOnHidden
                title={
                    <div className=' mt-[10px] pt-1 w-[50px] h-[50px] lg:h-full w-full'>
                        <Icons.LogoIcon />
                    </div>
                }
                placement='right'
                open={open}
                onClose={() => setOpen(false)}
            >
                {/* Log in (ONLY inside drawer) */}
                <div className='flex items-center gap-2 mb-4 md:hidden'>
                    <Icons.UserIcon />
                    <p className='font-semibold'>Log in</p>
                </div>

                {/* Cart (ONLY inside drawer) */}
                <div className='flex items-center gap-2 mb-6 md:hidden'>
                    <Icons.CartICon />
                    <p>Cart (0)</p>
                </div>
                <div className='border w-64 p-4 bg-white rounded-xl shadow-sm border-gray-100 space-y-1.5'>
                    <p className='text-sm font-semibold text-gray-500 px-3 py-1.5 mb-2 border-b border-gray-100 select-none'>
                        <span className=''></span> 8:00 - 22:00
                    </p>
                    <p className='text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 px-3 py-2 rounded-lg cursor-pointer transition-colors duration-150'>
                        Delivery info
                    </p>
                    <p className='text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 px-3 py-2 rounded-lg cursor-pointer transition-colors duration-150'>
                        About Us
                    </p>
                    <p className='text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 px-3 py-2 rounded-lg cursor-pointer transition-colors duration-150'>
                        Restaurants
                    </p>
                    <p className='text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 px-3 py-2 rounded-lg cursor-pointer transition-colors duration-150'>
                        Specialities
                    </p>
                </div>
            </Drawer>
        </>
    );
};
export default ModalDrawer;
