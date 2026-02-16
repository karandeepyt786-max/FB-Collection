import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { GiPlagueDoctorProfile } from "react-icons/gi";
function Nav() {

    const [navarr, setnavarr] = useState([])

    useEffect(() => {
        axios.get("http://localhost:5000/array")
            .then((res) => (setnavarr(res.data)))
            .catch((err) => (console.log("error is ", err)))
    }, [])

    return (
        <div className='flex justify-between w-full h-10 gap-20 px-2 py-2 overflow-hidden bg-black '>
            <div className='flex'><GiPlagueDoctorProfile size={"27px"} /><h1 > BuyCart</h1></div>
            <div className='flex flex-wrap justify-around w-auto gap-10 overflow-hidden '>
                {
                    navarr.map((items, index) => (
                        <Link key={index} to={items == "Home" ? "/" : items} >{items}</Link>
                    ))
                }
            </div>


        </div>
    )
}

export default Nav
