import React from 'react';
import Portfolio1 from '../../assets/Portfolio1.svg'
import Portfolio2 from '../../assets/Portfolio2.svg'
import Portfolio3 from '../../assets/Portfolio3.svg'
import Portfolio4 from '../../assets/Portfolio4.svg'
import Portfolio5 from '../../assets/Portfolio5.svg'
import Portfolio6 from '../../assets/Portfolio6.svg'


const RecentProjects = () => {
    return (
        <section className="w-full bg-[#070320] py-20 font-['Poppins']">
            <div className="max-w-315 mx-auto px-4 text-center">
                <div className="mb-16">
                    <h2 className="text-white text-[32px] font-bold mb-4">Our Recent Projects</h2>
                    <p className="text-white/70 text-[16px] max-w-15o mx-auto leading-relaxed">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    </p>
                </div>
                <div className="flex flex-wrap justify-center gap-6 mb-16">
                    <div className="w-full md:flex gap-6 mb-6">
                        <div className="flex-1 h-63 overflow-hidden rounded-[20px]">
                            <img src={Portfolio1} className="w-full h-full object-cover hover:scale-105 transition duration-500" alt="Project 1" />
                        </div>
                        <div className="flex-1 h-63 overflow-hidden rounded-[20px] mt-6 md:mt-0">
                            <img src={Portfolio2} className="w-full h-full object-cover hover:scale-105 transition duration-500" alt="Project 2" />
                        </div>
                        <div className="flex-1 h-63 overflow-hidden rounded-[20px] mt-6 md:mt-0">
                            <img src={Portfolio3} className="w-full h-full object-cover hover:scale-105 transition duration-500" alt="Project 3" />
                        </div>
                    </div>
                    <div className="w-full md:flex gap-6">
                        <div className="flex-[0.8] h-63 overflow-hidden rounded-[20px]">
                            <img src={Portfolio4} className="w-full h-full object-cover hover:scale-105 transition duration-500" alt="Project 4" />
                        </div>
                        <div className="flex-[1.2] h-63 overflow-hidden rounded-[20px] mt-6 md:mt-0">
                            <img src={Portfolio5} className="w-full h-full object-cover hover:scale-105 transition duration-500" alt="Project 5" />
                        </div>
                        <div className="flex-[0.8] h-63 overflow-hidden rounded-[20px] mt-6 md:mt-0">
                            <img src={Portfolio6} className="w-full h-full object-cover hover:scale-105 transition duration-500" alt="Project 6" />
                        </div>
                    </div>

                </div>
                <button className="bg-[#ffffff1a] cursor-pointer text-white px-8 py-3 rounded-md text-[17px] hover:bg-[#D80027] transition-all duration-300">
                    SEE ALL
                </button>

            </div>
        </section>
    );
};

export default RecentProjects;