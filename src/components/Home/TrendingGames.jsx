import React from 'react';
import callof from '../assets/callofduty.png'

const TrendingGames = () => {
    return (
        <section className="w-full bg-[#070320] py-1 font-['Poppins']">
            <div className="max-w-310 mx-auto px-4">
                <div className="mb-12">
                    <h2 className="text-[24px] font-bold text-white mb-4">Lorem Ipsum</h2>
                    <p className="text-[17px] text-white max-w-125 leading-relaxed opacity-80">
                        Lorem Ipsum is simply dummy text of the printing and typesetting
                        industry. Lorem Ipsum has been the industry's standard dummy text
                        ever since the 1500s.
                    </p>
                </div>

                <div className="relative">
                    <img
                        src={callof}
                        alt="Call of Duty"
                        className="w-full h-auto rounded-[20px] shadow-2xl"
                    />

                    <div className="absolute -top-10 -right-10 w-37.5 h-37.5 flex flex-wrap gap-2 opacity-50">
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                        <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrendingGames;