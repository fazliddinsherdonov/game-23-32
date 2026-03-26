import React from 'react';

const Footer = () => {
    return (
        <>
            <div className="max-w-full mx-auto px-25 pt-16 pb-8 justify-between bg-white font-['Poppins']">
                <div className="flex flex-wrap justify-between gap-10 border-b border-black/10 pb-12">

                    <div className="flex-1 min-w-62.5">
                        <h2 className="text-[24px] font-bold text-[#000000] mb-6">LOGO</h2>
                        <p className="text-[17px] text-[#000000] leading-relaxed mb-6 max-w-75">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        </p>
                        <span className="text-[17px] text-[#000000]">@Lorem</span>
                    </div>

                    <div className="flex-1 min-w-37.5">
                        <h3 className="text-[17px] font-bold text-[#000000] mb-6">About us</h3>
                        <ul className="space-y-4">
                            <li className="text-[17px] text-[#000000] cursor-pointer">Zeux</li>
                            <li className="text-[17px] text-[#000000] cursor-pointer">Portfolio</li>
                            <li className="text-[17px] text-[#000000] cursor-pointer">Careers</li>
                            <li className="text-[17px] text-[#000000] cursor-pointer">Contact us</li>
                        </ul>
                    </div>

                    <div className="flex-1 min-w-50">
                        <h3 className="text-[17px] font-bold text-[#000000] mb-6">Contact us</h3>
                        <p className="text-[17px] text-[#000000] mb-6 max-w-62.5">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        </p>
                        <p className="text-[17px] text-[#000000]">+908 89097 890</p>
                    </div>

                    <div className="flex items-end gap-4">
                        <div className="w-8 h-8 rounded-full bg-[#000000] flex items-center justify-center cursor-pointer">
                            <i className="fa-brands fa-facebook-f text-[#FFFFFF] text-[14px]"></i>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-[#000000] flex items-center justify-center cursor-pointer">
                            <i className="fa-brands fa-instagram text-[#FFFFFF] text-[14px]"></i>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-[#000000] flex items-center justify-center cursor-pointer">
                            <i className="fa-brands fa-twitter text-[#FFFFFF] text-[14px]"></i>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-[#000000] flex items-center justify-center cursor-pointer">
                            <i className="fa-brands fa-linkedin-in text-[#FFFFFF] text-[14px]"></i>
                        </div>
                    </div>
                </div>

                <div className="pt-8 text-center">
                    <p className="text-[17px] text-[#000000]">
                        Copyright ® 2022 prodesignerr All rights Reserved
                    </p>
                </div>
            </div>
        </>
    );
};

export default Footer;