import React, { useState } from "react";
import logo from "./Assets/logo-navbar.png";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const sidebaropen = () => {
    setIsOpen(!isOpen);
  };
  return (
    // Navbar
    <div className="bg-transparent absolute w-full">
      {/* Container */}
      <div className="w-[90%] max-w-[1200px] m-auto font-poppins  flex items-center justify-between py-5">
        {/* Logo */}
        <div>
          <h3 className="font-logo text-white text-2xl">Auralis</h3>
          {/* <img src={logo} alt="" className="w-20" /> */}
        </div>

        {/* Links and sidebar and button*/}
        <div className="flex items-center gap-3 md:gap-12">
          {/* links */}
          <div className="lg:block hidden text-gray-400">
            <ul className="flex items-center gap-9">
              <li>
                <a href="">Overview</a>
              </li>
              <li>
                <a href="">Tech Specs</a>
              </li>
              <li>
                <a href="">Reviews</a>
              </li>
            </ul>
          </div>

          {/* sidebar */}
          <div
            className={`fixed  bg-black text-white top-0 right-0 w-full h-[350px] flex justify-center pt-14 text-center ${
              isOpen ? "translate-y-0" : "-translate-y-full"
            }  lg:hidden duration-300 z-50`}
          >
            <i
              class="ri-close-large-line absolute top-10 right-10 text-xl"
              onClick={sidebaropen}
            ></i>
            <ul className="flex flex-col gap-14 text-xl font-medium font-saira mt-10">
              <li>
                <a href="#overview" onClick={() => setIsOpen(false)}>
                  Overview
                </a>
              </li>
              <li>
                <a href="#techspecs" onClick={() => setIsOpen(false)}>
                  Tech Specs
                </a>
              </li>
              <li>
                <a href="#aboutus" onClick={() => setIsOpen(false)}>
                  Reviews
                </a>
              </li>
            </ul>
          </div>

          {/* menu-icon */}
          <div className="lg:hidden">
            <i
              class="ri-apps-2-fill text-white lg:text-3xl text-xl"
              onClick={sidebaropen}
            ></i>
          </div>
          {/* buttons */}
          <div className="">
            <button className="px-1 py-1 bg-white rounded-2xl md:py-2 md:px-4">Buy now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
