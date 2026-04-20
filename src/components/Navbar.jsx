import React from "react"
import applenavlogo from "../assets/applenavlogo.svg"
import searchbuttonnav from "../assets/searchbuttonnav.svg"
import cartnavlogo from "../assets/cartnavlogo.svg"

export default function Navbar () {


    return (
        <nav className="flex justify-evenly align-middle bg-[rgba(250,250,252,0.75)] backdrop-blur-md sticky top-0 z-100">
            <a href="#"><img src={applenavlogo}></img></a>
            <a href="#" className="mt-3 font-extralight text-sm">Store</a>
            <a href="#" className="mt-3 font-extralight text-sm">Mac</a>
            <a href="#" className="mt-3 font-extralight text-sm">iPad</a>
            <a href="#" className="mt-3 font-extralight text-sm">iPhone</a>
            <a href="#" className="mt-3 font-extralight text-sm">Watch</a>
            <a href="#" className="mt-3 font-extralight text-sm">Vision</a>
            <a href="#" className="mt-3 font-extralight text-sm">Airpods</a>
            <a href="#" className="mt-3 font-extralight text-sm">TV & Home</a>
            <a href="#" className="mt-3 font-extralight text-sm">Entertainment</a>
            <a href="#" className="mt-3 font-extralight text-sm">Accesories</a>
            <a href="#" className="mt-3 font-extralight text-sm">Support</a>
            <a href="#"><img src={searchbuttonnav}></img></a>
            <a href="#"><img src={cartnavlogo}></img></a>
        </nav>
    )
}