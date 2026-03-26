import React from 'react';
import Shadow from '../../assets/Shadow.png'
import Ninza from '../../assets/Ninza.png'
import Robo from '../../assets/Robo.png'
import Strike from '../../assets/strike.png'

const CallOfDutySection = () => {
    return (

        <section className="w-full bg-[#070320] py-16 font-['Poppins']">
            <div className="max-w-330 mx-auto px-4">
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-[24px] font-bold text-white">Currently Trending Games</h2>

                    <button className="  px-6 py-3 hover: bg-[#D80027] cursor-pointer rounded-full font-semibold hover:scale-105 transition">
                        <span className="cursor-pointer">SEE ALL</span>
                    </button>
                </div>

                <div className="flex flex-wrap justify-between gap-6">
                    <div className="flex-1 min-w-62.5 flex flex-col items-center">

                        <img src={Shadow} className=" w-full h-full object-cover hover:scale-105 transition duration-500 rounded-[20px] mb-4" />
                        <div className="flex items-center gap-2">
                            <i className="fa-solid fa-fire text-white"></i>
                            <span className="text-[17px] text-white">40 Followers</span>
                        </div>
                    </div>
                    <div className="flex-1 min-w-62.5 flex flex-col items-center">

                        <img src={Ninza} className=" w-full h-full object-cover hover:scale-105 transition duration-500  rounded-[20px] mb-4" />
                        <div className="flex items-center gap-2">
                            <i className="fa-solid fa-fire text-white"></i>
                            <span className="text-[17px] text-white">40 Followers</span>
                        </div>
                    </div>
                    <div className="flex-1 min-w-62.5 flex flex-col items-center">
                        <img src={Robo} className=" w-full h-full object-cover hover:scale-105 transition duration-500 rounded-[20px] mb-4" />
                        <div className="flex items-center gap-2">
                            <i className="fa-solid fa-fire text-white"></i>
                            <span className="text-[17px] text-white">40 Followers</span>
                        </div>
                    </div>
                    <div className="flex-1 min-w-62.5 flex flex-col items-center">

                        <img src={Strike} className=" w-full h-full object-cover hover:scale-105 transition duration-500 rounded-[20px] mb-4" />
                        <div className="flex items-center gap-2">
                            <i className="fa-solid fa-fire text-white"></i>
                            <span className="text-[17px] text-white">40 Followers</span>
                        </div>
                    </div>
                </div>

                <div className="mt-24 text-center">
                    <p className="text-[24px] font-bold text-white max-w-175 mx-auto leading-relaxed">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    </p>
                </div>
            </div>
        </section>


    );
};

export default CallOfDutySection;