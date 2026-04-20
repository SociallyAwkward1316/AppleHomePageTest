import React from "react";
import ipadhero from "../assets/ipadhero.jpeg"
import macbookair from "../assets/macbookairbg.jpeg"
import airpodpro3 from "../assets/airpodpro3.jpeg"
import iphonetradein from "../assets/iphonetradein.jpeg"
import applelogo from "../assets/applenavlogo.svg"



export default function Lowerproduct () {


    return (
        <div className="flex justify-evenly h-dvh w-screen flex-wrap">
            <div className="bg-cover bg-center mt-3 h-150 w-175 flex flex-col items-center" style={{backgroundImage: `url(${ipadhero})`}}>
                <h1 className="text-4xl font-bold mt-12">iPad Air</h1>
                <p className="mt-4 mb-4 text-xl font-light">Now supercharged by M4</p>
                <div className="flex gap-5">
                    <a href="#" className="bg-[rgb(0,113,227)] text-white px-5 py-3 rounded-full inline-block text-sm">Learn More</a>
                    <a href="#" className="border border-[rgb(0,113,227)] text-[rgb(0,113,227)] px-5 py-3 rounded-full inline-block hover:bg-[rgb(0,113,227)] hover:text-white">Buy</a>
                </div>

            </div>

            <div className="bg-cover bg-center mt-3 h-150 w-175 flex flex-col items-center" style={{backgroundImage: `url(${macbookair})`}}>
                <h1 className="text-4xl font-bold mt-12">Macbook Air</h1>
                <p className="mt-4 mb-4 text-xl font-light">Now supercharged by M5</p>
                <div className="flex gap-5">
                    <a href="#" className="bg-[rgb(0,113,227)] text-white px-5 py-3 rounded-full inline-block text-sm">Learn More</a>
                    <a href="#" className="border border-[rgb(0,113,227)] text-[rgb(0,113,227)] px-5 py-3 rounded-full inline-block hover:bg-[rgb(0,113,227)] hover:text-white">Buy</a>
                </div>
            </div>

            <div className="bg-cover bg-center mt-3 h-150 w-175 flex flex-col items-center" style={{backgroundImage: `url(${airpodpro3})`}}>
                <h1 className="text-4xl font-bold mt-12">AirPods Pro 3</h1>
                <p className="mt-4 text-xl font-light">The world's best in-ear</p>
                <p className="mb-4 text-xl font-light">Active Noise Cancellation</p>
                <div className="flex gap-5">
                    <a href="#" className="bg-[rgb(0,113,227)] text-white px-5 py-3 rounded-full inline-block text-sm">Learn More</a>
                    <a href="#" className="border border-[rgb(0,113,227)] text-[rgb(0,113,227)] px-5 py-3 rounded-full inline-block hover:bg-[rgb(0,113,227)] hover:text-white">Buy</a>
                </div>
            </div>


            <div className="bg-cover bg-center mt-3 h-150 w-175 flex flex-col items-center" style={{backgroundImage: `url(${iphonetradein})`}}>
                <div className="flex align-middle justify-center mt-11">
                    <img className="h-10 w-10 object-contain scale-220 pt-1" src={applelogo}></img>
                    <h1 className="text-4xl font-bold pt-1">Trade In</h1>
                </div>
                <p className="mt-4 text-xl font-light">Get you up to $195-$685</p>
                <p className="text-xl font-light">in credit when you trade in</p>
                <p className="mb-4 text-xl font-light">iPhone 13 or higher</p>
                <div className="flex gap-5">
                    <a href="#" className="bg-[rgb(0,113,227)] text-white px-5 py-3 rounded-full inline-block text-sm">Get your estimate</a>
                </div>
            </div>

        </div>
    )
}