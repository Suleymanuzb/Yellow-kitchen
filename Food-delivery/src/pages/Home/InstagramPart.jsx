import insPart1 from "../../assets/instagramPart/Rectangle10.png";
import insPart2 from "../../assets/instagramPart/Rectangle11.png";
import insPart3 from "../../assets/instagramPart/Rectangle12.png";
import insPart4 from "../../assets/instagramPart/Rectangle13.png";

const Images = [
    {
        image: insPart1,
    },
    {
        image: insPart2,
    },
    {
        image: insPart3,
    },
    {
        image: insPart4,
    },
];

export const InstagramPart = () => {
    return (
        <>
            <div className='container'>
                <h1 className='text-[36px] text-[#313030 mb-5.25'>
                    #YellowKitchens{" "}
                    <span className='text-[#9093A6]'>in instagram</span>
                </h1>

                <div className='grid grid-cols-1 gap-y-5 gap-x-5 items-center mt-5.25 md:grid-cols-2 md:gap-y-5 gap-x-5 lg:grid-cols-4'>
                    {Images.map((item, index) => {
                        return (
                            <div
                                className='rounded-full w-full'
                                key={item.index}
                            >
                                <img
                                    className='w-full object-cover'
                                    src={item.image}
                                    alt='instagram page '
                                />
                            </div>
                        );
                    })}
                </div>
            </div>
        </>
    );
};
