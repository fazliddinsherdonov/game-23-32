import React from 'react';
import bgstrike from '../../assets/bgstrike.png'
import icon1 from '../../assets/icon1.svg'
import icon2 from '../../assets/icon2.svg'
import icon3 from '../../assets/icon3.svg'
import icon4 from '../../assets/icon4.svg'
import icon5 from '../../assets/icon5.svg'
import icon6 from '../../assets/icon6.svg'

const ServiceSection = () => {
    const services = [
        { id: 1, title: "Mobile Game Development", icon: icon1 },
        { id: 2, title: "PC Game Development", icon: icon2 },
        { id: 3, title: "PS4 Game Development", icon: icon3 },
        { id: 4, title: "AR/VR Solutions", icon: icon4 },
        { id: 5, title: "AR/VR Design", icon: icon5 },
        { id: 6, title: "3D Modeling", icon: icon6 },
    ];

    return (
        <section className="relative w-full min-h-screen flex items-center justify-center font-['Poppins'] overflow-hidden py-20">
            <div className="absolute inset-0">
                <img
                    src={bgstrike} alt="background" className="w-full h-full object-cover"/>
            </div>
            <div className="relative z-10 max-w-6xl mx-auto px-4 text-center w-full">
                <div className="mb-16">
                    <h2 className="text-white text-[36px] md:text-[48px] font-bold mb-6 max-w-4xl mx-auto leading-tight">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    </h2>
                    <p className="text-white/70 text-[16px] max-w-3xl mx-auto leading-relaxed">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                    </p>
                </div>
                <div className="flex flex-col items-center mt-24">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 w-full mb-12">
                        {services.slice(0, 4).map((service) => (
                            <div key={service.id} className="flex flex-col items-center group">
                                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-8 transition-transform group-hover:scale-110 shadow-lg">
                                    <img 
                                        src={service.icon} 
                                        alt={service.title}
                                        className="w-12 h-12 object-contain"
                                    />
                                </div>
                                <p className="text-white text-[16px] font-semibold mb-6">{service.title}</p>
                                <div className="text-[#D80027] text-3xl cursor-pointer transition-transform group-hover:translate-x-2">→</div>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-xl mx-auto">
                        {services.slice(4, 6).map((service) => (
                            <div key={service.id} className="flex flex-col items-center group">
                                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-8 transition-transform group-hover:scale-110 shadow-lg">
                                    <img 
                                        src={service.icon} 
                                        alt={service.title}
                                        className="w-12 h-12 object-contain"
                                    />
                                </div>
                                <p className="text-white text-[16px] font-semibold mb-6">{service.title}</p>
                                <div className="text-[#D80027] text-3xl cursor-pointer transition-transform group-hover:translate-x-2">→</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceSection;