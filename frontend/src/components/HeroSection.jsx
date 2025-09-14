import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';

function HeroSection() {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }
    return (
        <div className='text-center'>
            <div className='flex flex-col gap-5 my-10'>
               
                <h1 className='text-5xl font-bold'>Search, Apply & <br /> Get Your <span className='text-[#0D9488]'>Dream Job</span></h1>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Autem facere ab quaerat eaque, temporibus accusantium?</p>
                <div className='flex w-[40%] shadow-ld border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto '>
                    <input type="text" placeholder='Find Your Dream Job' onChange={(e) => setQuery(e.target.value)} className='outline-none border-none w-full ' />
                    <Button onClick={searchJobHandler} className="rounded-r-full bg-[#0D9488]">
                        <Search className='h-5 w-5' />
                    </Button>
                </div>
            </div>


        </div>
    )
}

export default HeroSection