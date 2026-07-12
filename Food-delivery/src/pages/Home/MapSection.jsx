import React from "react";

export const MapSection = () => {
    return (
        <div className='my-18 container'>
            <iframe
                src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d614.0812786112956!2d60.621689399710945!3d41.558156363796016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x41dfc9842c81fc9d%3A0x9e434d2b8a616ce9!2sIT%20Park!5e0!3m2!1sru!2s!4v1781632647533!5m2!1sru!2s'
                width='100%'
                height='600px'
                style={{ border: 0 }}
                allowFullScreen=''
                referrerPolicy='no-referrer-when-downgrade'
                title='IT Park Map'
            ></iframe>
        </div>
    );
};
