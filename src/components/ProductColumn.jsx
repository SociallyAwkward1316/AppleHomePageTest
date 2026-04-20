import React from "react"
import applelogo from "../assets/applenavlogo.svg"
import iphonehero from "../assets/iphonefamhero.jpeg"
import watchheader from "../assets/watchheroheader.png"
import watchhero from "../assets/watchhero.jpeg"
import machero from "../assets/macbookhero.jpeg"

export default function ProductColumn () {



    return (
        <>
        <div className="w-screen h-160 bg-cover flex bg-center flex-col items-center" style={{backgroundImage: `url(${iphonehero})`}}>
            <div className="mt-17 flex flex-col items-center">
                <h1 className="text-5xl font-semibold">iPhone</h1>
                <p className="text-3xl font-extralight mt-2 mb-2">Meet the latest iPhone lineup</p>
                <div className="flex gap-5">
                    <a href="#" className="bg-[rgb(0,113,227)] text-white px-5 py-3 rounded-full inline-block">Learn More</a>
                    <a href="#" className="border border-[rgb(0,113,227)] text-[rgb(0,113,227)] px-5 py-3 rounded-full inline-block hover:bg-[rgb(0,113,227)] hover:text-white">Shop iPhone</a>
                </div>
            </div>


        </div>

                <div className="w-screen h-160 bg-cover flex bg-center flex-col items-center mt-3" style={{backgroundImage: `url(${watchhero})`}}>
            <div className="mt-17 flex flex-col items-center">
                <div className="flex align-middle justify-center">
                    <img className="h-15 w-15 object-contain scale-220 pb-1" src={applelogo}></img>
                    <h1 className="text-5xl font-light"><span className="font-bold">Watch</span> Series 11</h1>
                </div>
                <p className="text-3xl font-extralight mt-2 mb-2">The ultimate way to watch your health</p>
                <div className="flex gap-5">
                    <a href="#" className="bg-[rgb(0,113,227)] text-white px-5 py-3 rounded-full inline-block">Learn More</a>
                    <a href="#" className="border border-[rgb(0,113,227)] text-[rgb(0,113,227)] px-5 py-3 rounded-full inline-block hover:bg-[rgb(0,113,227)] hover:text-white">Buy</a>
                </div>
            </div>


            


        </div>


        <div className="w-screen h-160 bg-cover flex bg-center flex-col items-center mt-3" style={{backgroundImage: `url(${machero})`}}>
            <div className="mt-17 flex flex-col items-center">
                <h1 className="text-5xl font-semibold">MacBook Neo</h1>
                <p className="text-3xl font-extralight mt-2 mb-2">Amazing Mac. Surprising Price.</p>
                <div className="flex gap-5">
                    <a href="#" className="bg-[rgb(0,113,227)] text-white px-5 py-3 rounded-full inline-block">Learn More</a>
                    <a href="#" className="border border-[rgb(0,113,227)] text-[rgb(0,113,227)] px-5 py-3 rounded-full inline-block hover:bg-[rgb(0,113,227)] hover:text-white">Buy</a>
                </div>
            </div>


        </div>




        </>
    )
}