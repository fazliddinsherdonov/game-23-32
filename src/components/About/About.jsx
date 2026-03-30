import React from 'react';
import About from '../../assets/abouthero.png';
import Footer from '../../assets/aboutfooter.png';
import ourteam1 from '../../assets/ourteam1.svg'
import ourteam2 from '../../assets/ourteam2.svg'
import ourteam3 from '../../assets/ourteam3.svg'
import ourteam4 from '../../assets/ourteam4.svg'

const AboutUs = () => {
    const features = [
        { id: 1, title: "Lorem Ipsum", color: "text-[#000000]", bg: "bg-[#FFFFFF]" },
        { id: 2, title: "Lorem Ipsum", color: "text-[#000000]", bg: "bg-[#FFFFFF]" },
        { id: 3, title: "Lorem Ipsum", color: "text-[#000000]", bg: "bg-[#FFFFFF]" },
    ];

    
    const teamMembers = [
        { id: 1, name: "John peter", role: "COO", image: ourteam1 },
        { id: 2, name: "Jane Doe", role: "CEO", image: ourteam2 },
        { id: 3, name: "Mike Johnson", role: "CTO", image: ourteam3 },
        { id: 4, name: "Sarah Smith", role: "CFO", image: ourteam4 },
    ];

    return (
        <section className="bg-[#070320] text-white py-16 px-6 md:px-20">
            <div className="max-w-7xl mx-auto">

                {/* About Section */}
                <div className="flex flex-col md:flex-row items-center gap-10 mb-24">
                    <div className="flex-1 text-left">
                        <p className="text-[#FB9E3C] font-semibold mb-2">About us</p>
                        <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                            Lorem Ipsum is simply <br />
                            dummy text of the <br />
                            printing and.
                        </h2>
                        <p className="text-white/70 mb-8 max-w-md">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                        </p>
                        <button className="bg-[#FB9E3C] text-[#070320] px-8 py-3 rounded-full font-bold hover:opacity-90 transition">
                            Get in touch
                        </button>
                    </div>

                    <div className="flex-1 relative">
                        <div className="rounded-3xl overflow-hidden border border-white/10">
                            <img
                                src={About}
                                alt="Assassin Character"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>
                </div>

                {/* Why Work With Us Section */}
                <div className="mt-10">
                    <h3 className="text-2xl md:text-3xl font-bold mb-10">Why work with us</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {features.map((item) => (
                            <div key={item.id} className={`${item.bg} p-10 rounded-[40px] border border-white/5 transition-colors`}>
                                <span className="bg-[#000000]/10 text-[#000000] text-xs font-bold px-4 py-1 rounded-full inline-block mb-6">
                                    Lorem Ipsum
                                </span>
                                <h4 className="text-xl font-bold mb-4 text-[#000000]">Lorem Ipsum</h4>
                                <p className="text-[#000000] text-sm leading-relaxed">
                                    Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                                    Lorem Ipsum has been the industry's standard.
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer Content Section */}
                <div className="mt-24 -mx-6 md:-mx-20 bg-[#FFFFFF] py-16 px-6 md:px-20 flex flex-col md:flex-row items-center justify-center gap-12">
                    <div className="flex-1 max-w-xl">
                        <img
                            src={Footer}
                            alt="Game Preview"
                            className="w-full h-auto rounded-2xl shadow-2xl"
                        />
                    </div>
                    <div className="flex-1 max-w-md text-[#000000]">
                        <h3 className="text-sm font-bold text-[#FB9E3C] mb-2">Lorem Ipsum</h3>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        </h2>
                        <p className="text-[#000000] text-sm leading-relaxed mb-6">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                        </p>
                    </div>
                </div>

                <div className="mt-24">
                    <h2 className="text-3xl font-bold mb-12">Our Team</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {teamMembers.map((member) => (
                            <div key={member.id} className="bg-[#1C140F] p-8 rounded-[35px] flex flex-col items-center text-center border border-white/5">
                                <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-[#1C140F]">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h4 className="font-bold text-[19px] text-[#FFFFFF]">{member.name}</h4>
                                <p className="text-[#E8E8E8] text-sm mt-1">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutUs;