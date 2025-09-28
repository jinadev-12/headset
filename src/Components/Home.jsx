import React from 'react'
import home from "./Assets/headset-home.png";

function Home() {
  return (
    // Home
    <div
      className="bg-cover md:bg-center bg-[position:35%_center]  bg-no-repeat h-[80vh] md:h-[100vh]"
      style={{ backgroundImage: `url(${home})` }}
    >
      {/* Container */}
      <div className="w-[90%] max-w-[1200px] flex flex-col pt-24 text-white m-auto gap-5">
        {/* title */}
        
          <h1 className="font-bold text-4xl  md:text-6xl">
            Hear Every Detail. <br /> Feel Every Beat.
          </h1>
        

        {/* para and button */}
        <div className="flex flex-col gap-5">
          {/* para */}
          <p className="text-lg text-gray-300">
            Premium headsets built for gamers, creators, and music
            lovers.Engineered for comfort, clarity, and total immersion.
          </p>
          {/* button */}
          <div className=" text-center">
            <button className=" bg-white text-black px-4 py-2 font-medium text-[17px] rounded-xl">
              Buy now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home