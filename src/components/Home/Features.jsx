import React from 'react';
import bgstrike from '../../assets/bgstrike.png'

const ServiceSection = () => {
    return (
        <section className=" relative w-full min-h-305 flex items-center justify-center font-['Poppins'] overflow-hidden">
            <div className="absolute inset-0 py-14">
                <img
                    src={bgstrike} alt="background" className="w-full h-full object-cover"/>
            </div>
            <div className="relative z-10 max-w-300 mx-auto px-4 text-center">
                <div className="mb-20">
                    <h2 className="text-white text-[28px] md:text-[32px] font-bold mb-6 max-w-200 mx-auto leading-tight">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    </h2>
                    <p className="text-white/80 text-[16px] max-w-175 mx-auto leading-relaxed">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-y-16 gap-x-8">
                    <div className="flex flex-col items-center group">
                        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                            <span className="text-black font-bold text-[12px]">ICON</span>
                        </div>
                        <p className="text-white text-[15px] font-medium">Mobile Game Development</p>
                        <div className="mt-4 text-[#D80027]">→</div>
                    </div>
                    <div className="flex flex-col items-center group">
                        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                            <span className="text-black font-bold text-[12px]">ICON</span>
                        </div>
                        <p className="text-white text-[15px] font-medium">PC Game Development</p>
                        <div className="mt-4 text-[#D80027]">→</div>
                    </div>
                    <div className="flex flex-col items-center group">
                        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                            <span className="text-black font-bold text-[12px]">ICON</span>
                        </div>
                        <p className="text-white text-[15px] font-medium">PS4 Game Development</p>
                        <div className="mt-4 text-[#D80027]">→</div>
                    </div>
                    <div className="flex flex-col items-center group">
                        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                            <span className="text-black font-bold text-[12px]">ICON</span>
                        </div>
                        <p className="text-white text-[15px] font-medium">AR/VR Solutions</p>
                        <div className="mt-4 text-[#D80027]">→</div>
                    </div>
                    <div className="flex flex-col items-center group">
                        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                            <span className="text-black font-bold text-[12px]">ICON</span>
                        </div>
                        <p className="text-white text-[15px] font-medium">AR/VR Design</p>
                        <div className="mt-4 text-[#D80027]">→</div>
                    </div>
                    <div className="flex flex-col items-center group">
                        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                            <span className="text-black font-bold text-[12px]">ICON</span>
                        </div>
                        <p className="text-white text-[15px] font-medium">3D Modeling</p>
                        <div className="mt-4 text-[#D80027]">→</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceSection;