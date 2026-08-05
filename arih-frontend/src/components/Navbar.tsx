import React from 'react';
import {useNavigate} from "react-router-dom";
import {useState, useEffect } from 'react';

interface Props {
    text: string;
    to: string;
}
const NavLink:React.FC<Props> = ({text, to}) => {
    const navigate = useNavigate();

    return(
        <button
            className="
            relative
            text-arih-cream 
            font-normal-title 
            font-semibold
            transition-colors
            duration-300
            
            after:content-['']
            after:absolute
            after:left-0
            after:-bottom-1
            after:h-[1px]
            after:w-0
            after:bg-arih-cream
            after:transition-all
            after:duration-300

            hover:after:w-full"

            onClick={() => navigate(to)}
        >
            {text}
        </button>
    )
};

const Navbar: React.FC = () => {
    // Change background color when scrolling
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return(
        <div>
            <nav className={`fixed top-0 left-0 z-100 w-full px-8 py-3.5 flex justify-between items-center ${isScrolled ? 'bg-arih-black' : 'bg-transparent'}`}>
                <div className='flex gap-5'>
                    <NavLink text="SHOP" to="/"/>
                    <NavLink text="OUR STORY" to="/"/>
                    <NavLink text="EVENTS" to="/"/>
                </div>
                <div className='absolute left-1/2 -translate-x-1/2 flex gap-0.3 items-center'>
                    <h1 className="font-normal-title font-bold text-4xl text-arih-cream">ARIH</h1>
                    <h1 className="pt-0.5 font-korean-title text-3xl text-arih-cream">아리</h1>
                </div>
                <div>
                    <a href="https://www.walmart.com/brand/arih/20048929"
                        target="_blank"
                    >
                        <button 
                            className='px-3 py-1.5 bg-white rounded-full flex gap-1 hover:bg-walmart text-walmart hover:text-white'
                        >
                            <p className='text-xs font-medium'>Shop at </p>
                            <p className='text-xs font-bold '>Walmart</p>
                    
                        </button>
                    </a>
                    
                </div>
                
            </nav>
        </div>
        
    )
}

export default Navbar;