import React from 'react'
import { Link } from 'react-router-dom'

const Heder = () => {
    return (
        <header className="bg-[#070320] text-[#FFFFFF] px-8 py-4 flex items-center justify-between font-['Poppins']">

            <Link to="/" className="text-[30px] font-extrabold">
                LOGO
            </Link>

            <div className="flex items-center gap-8">

                <nav className="flex items-center gap-10">
                    <Link to="/" className="text-[17px] hover:text-[#D80027] transition">
                        Home
                    </Link>
                    <Link to="/about" className="text-[17px] hover:text-[#D80027] transition">
                        About us
                    </Link>
                    <Link to="/portfolio" className="text-[17px] hover:text-[#D80027] transition">
                        Portfolio
                    </Link>
                    <Link to="/news" className="text-[17px] hover:text-[#D80027] transition">
                        News
                    </Link>
                </nav>

                <Link to="/contact">
                    <button className="bg-[#D80027] hover:bg-[#4e1923] cursor-pointer text-[#FFFF] px-5 py-2 rounded-lg transition text-[17px]">
                        Contact us
                    </button>
                </Link>

            </div>

        </header>
    )
}

export default Heder