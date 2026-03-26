import React from 'react';


const Newsletter = () => {
    return (
        <section className="w-full bg-[#070320] py-20 font-['Poppins'] px-4">
            <div className="max-w-310 mx-auto">
                <div className="mb-12">
                    <h2 className="text-white text-[32px] font-bold mb-4">Lorem Ipsum</h2>
                    <p className="text-white/70 text-[16px] max-w-125 leading-relaxed">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                    </p>
                </div>
                <div className="w-full bg-white rounded-[20px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="max-w-112.5">
                        <h3 className="text-[#000000] text-[28px] font-bold mb-2">Stay in the loop</h3>
                        <p className="text-[#000000]/70 text-[16px]">
                            Subscribe to receive the latest news and updates about TDA.
                            We promise not to spam you!
                        </p>
                    </div>
                    <div className="w-full md:w-auto relative flex items-center bg-black rounded-lg p-1 min-w-75 md:min-w-100">
                        <input
                            type="email"
                            placeholder="Enter email address"
                            className="w-full bg-transparent text-white px-4 py-3 outline-none text-[15px]"
                        />
                        <button className="bg-[#D80027] text-white px-6 py-2 rounded-lg text-[15px] font-medium hover:bg-[#b00020] transition">
                            Continue
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Newsletter;