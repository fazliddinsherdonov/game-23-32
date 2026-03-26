import React from "react";
import Herogame from '../../assets/herogame.png'; 
import Unviral from '../../assets/uniral.svg';    

const Hero = () => {
    return (
        <section className="relative bg-[#070320] text-white min-h-screen flex items-center overflow-hidden px-6 md:px-20">
            
            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="flex-1 text-center md:text-left">
                    <p className="text-[#FB9E3C] font-semibold mb-3">
                        Proved By prodesigner
                    </p>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                        Work that we <br />
                        produce for our <br />
                        clients
                    </h1>

                    <p className="text-gray-400 mb-10 max-w-md mx-auto md:mx-0">
                        Lorem Ipsum is simply dummy text of the printing and 
                        typesetting industry. Lorem Ipsum has been the 
                        industry's standard.
                    </p>

                    <button className="bg-[#E74040] px-10 py-4 rounded-full font-bold hover:bg-[#ff4d4d] transition-all shadow-xl shadow-red-600/30">
                        Get more details
                    </button>
                </div>
                <div className="flex-1 flex justify-center items-center relative">
                    <div 
                        className="w-87.5 h-87.5 md:w-138 md:h-138 bg-contain bg-no-repeat bg-center relative"
                        style={{ backgroundImage: `url(${Herogame})` }}>
                        <img 
                            src={Unviral} 
                            alt="Unviral Logo" 
                            className="absolute top-[10%] right-[-5%] md:right-[-10%] w-20 md:w-28 object-contain"
                        />
                    </div>
                </div>

            </div>

        </section>
    );
}

export default Hero;