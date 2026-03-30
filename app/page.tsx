"use client"
import Image from "next/image";
import { motion } from "framer-motion";
import Reviews from "@/components/Reviews";
import Link from 'next/link';
import { useState, useEffect } from "react";

export default function Home() {

  {/* menu items*/}
  const menuItems = [
    
  "Tonkotsu", "|", "Spice Beef Brisket", "|",
  "Seafood Ramen", "|", "Grilled Chicken Ramen", "|",
  "Vegetable Ramen", "|", "Hibachi Chicken", "|",
  "Hibachi Salmon", "|", "Combo Hibachi", "|",
  "Beef Fried Rice", "|", "Crab Ragoon", "|",
  "Potstickers", "|", "Sesame Chicken", "|",
  
];
  
  const duplicatedMenuItems = [...menuItems];
   const [isMobile, setIsMobile] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
      window.scrollTo(0, 0);
    };
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  
  return (
    <div id="home" className = "flex flex-col">
      <div style={{ backdropFilter: "blur(12px)",WebkitBackdropFilter: "blur(12px)", width: "100%",position: "sticky",top: 0,background: "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent)", zIndex: 100,}}>
      {/* Top Bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 20px",}}>
        <div style={{ fontSize: "20px", fontWeight: "bold" }}>
          <a href="#home">
          TROY HIBACHI RAMEN
          </a>
        </div>
        {/* Desktop Menu */}
        {!isMobile && (
          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
            <a href="https://troyhibachi.fronteats.com/#/" target="_blank" rel="noopener noreferrer" className="hover:text-[#D97036]"  style={{ cursor: "pointer" }}>MENU</a>
            <div className="hover:text-[#D97036]" style={{ cursor: "pointer"}}><a href="#hours" >HOURS</a></div>
            <a href="https://troyhibachi.fronteats.com/#/" target="_blank" rel="noopener noreferrer">
            <div className="hover:bg-[#D97036] hover:text-black!" style={{ border: "1px solid #D97036",padding: "8px 12px", color: "#D97036", cursor: "pointer",}}>
              Order</div>
            </a>
          </div>
        )}
        {isMobile && (
          <div
            onClick={() => setOpen(!open)}
            style={{
              fontSize: "24px",
              cursor: "pointer",
              userSelect: "none",
            }}
          >
            {open ? "✕" : "☰"}
          </div>
        )}
      </div>
      {isMobile && open && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "12px 16px",
            gap: "12px",
          }}
        >
          <a className="hover:text-[#D97036]" style={{ cursor: "pointer" }} href="https://troyhibachi.fronteats.com/#/" target="_blank" rel="noopener noreferrer">
            MENU
          </a>
          <div className="hover:text-[#D97036]" style={{ cursor: "pointer"}}><a href="#hours">HOURS</a></div>

          <a href="https://troyhibachi.fronteats.com/#/" target="_blank" rel="noopener noreferrer"><div
            className="hover:bg-[#D97036] hover:text-black!"
            style={{
              border: "1px solid #D97036",
              padding: "10px",
              color: "#D97036",
              textAlign: "center",
              cursor: "pointer",
            }}
          
          > 
              Order
          </div>
          </a>
        </div>
      )}
    </div>

      {/*body*/}
      <div className="">

        {/*home*/}
        <div className="w-full min-h-[100dvh] flex items-center bg-cover bg-center transition-all duration-500" 
          style={{ backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0) 10%, rgba(0,0,0,0.8) 80%),radial-gradient(circle, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 100%), url("/thar.jpeg")'}}>
          <div className="w-full md:w-[60%] flex flex-col justify-center p-6 md:p-12 lg:p-20 ">
          <div className="text-[#D97036] font-bold tracking-widest text-sm md:text-base mb-2"> EST. 2025 - TROY AL</div>
          <div className="text-white text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight">Taste The<span className="text-[#DFB619]"> Tradition.</span>
        </div>
        <div className="text-gray-300 text-lg md:text-xl mt-4 max-w-md">
          25 Years of Craft in Every Dish — Welcome to Troy Hibachi Ramen. Where Every Bowl Tells a Story.
        </div>
        <div className="flex mt-8">
          <a href="https://troyhibachi.fronteats.com/#/" target="_blank" rel="noopener noreferrer">
            <button className="w-full md:w-auto bg-[#D97036] text-black px-10 py-4 font-bold uppercase tracking-wider hover:bg-[#D97049] hover:scale-101 transition-all shadow-2xl">
              Explore Menu
            </button>
          </a>
        </div>
        </div>
      </div>

        {/*sliding banner*/}
        <div className="w-[100dvw] h-[10dvh] min-h-full bg-black overflow-hidden flex items-center">
          {/*Track 1*/}
        <motion.div className="flex flex-shrink-0" animate={{ x: ["0%", "-100%"] }} transition={{ ease: "linear", duration: 30, repeat: Infinity }}>
          {duplicatedMenuItems.map((name, index) => (
            <span key={`track1-${index}`} className="mx-8 text-2xl font-semibold text-gray-500 hover:text-gray-300 transition-colors cursor-default">
              {name}
            </span>
          ))}
        </motion.div>
        {/*Track 2*/}
        <motion.div className="flex flex-shrink-0" animate={{ x: ["0%", "-100%"] }} transition={{ ease: "linear", duration: 30, repeat: Infinity }}>
          {duplicatedMenuItems.map((name, index) => (
            <span key={`track1-${index}`} className="mx-8 text-2xl font-semibold text-gray-500 hover:text-gray-300 transition-colors cursor-default">
              {name}
            </span>
          ))}
        </motion.div>
        </div>

        {/*about*/}
        <div className="w-full min-h-full bg-white flex flex-col md:flex-row">
          
          {/*left side*/}
          {/* Bug fix: Added text-white so the paragraph text isn't invisible on the black background */}
          <div className="w-full md:w-[50%] min-h-full bg-black text-white flex justify-center p-[40px] flex-col">
            <div><p className="text-[#D97036] mb-[10px]">OUR MISSION</p></div>
            <div><p className="text-[40px] md:text-[50px] mb-[20px] leading-tight">Dedication is <br></br><span className="text-yellow-400">Everything</span></p></div>
            <div>"Every bowl begins with a story. We believe that great food is an act of love and dedication—nothing rushed, nothing compromised."</div>
            <div className="mt-[30px]"><hr className="opacity-20"></hr></div>
            {/* Bug fix: Changed align-middle to items-center (Tailwind's flexbox class) and added flex-wrap */}
            <div className="mt-[30px] flex items-center justify-between flex-wrap gap-4 text-center sm:text-left">
              <div>
                <span className="block text-3xl text-amber-300">18</span>
                <div>HOUR BROTH</div>
              </div>
              <div>
                <span className="block text-3xl text-amber-300">6</span>
                <div>CORE BOWLS</div>
              </div>
              <div>
                <span className="block text-3xl text-amber-300">100%</span>
                <div>HANDMADE</div>
              </div>
            </div>
          </div>

          {/*right side*/}
          {/* Fix: Stacks to 1 column on mobile, snaps back to 2x2 grid on medium screens */}
          <div className="w-full md:w-[50%] min-h-full bg-black grid aspect-auto md:aspect-square grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 gap-2 p-2">
            
            {/*1*/}
            <div className="flex p-[10%] flex-col min-h-[300px] sm:min-h-0" style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("/tonkotsu.jpg")`, backgroundSize: '175%', backgroundPosition: 'center'}}>
              <div className="flex justify-end text-6xl text-amber-300 font-['Noto_Serif_HK'] text-white "><p>浓</p></div>
              <div className="flex flex-col justify-end items-start h-full text-xl sm:text-2xl text-white">
                <div className="text-[#D97036] font-['EB_Garamond']">01</div>
                <div className="">Tonkotsu</div>
                <div className="">a rich, creamy Japanese noodle soup from Fukuoka, Japan</div>
              </div>
            </div>
            
            {/*2*/}
            <div className="flex p-[10%] flex-col min-h-[300px] sm:min-h-0" style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("/spicy.jpg")`, backgroundSize: '270%', backgroundPosition: 'center'}}>
              <div className="flex justify-end text-6xl text-amber-300 font-['Noto_Serif_HK'] text-white "><p>辣</p></div>
              <div className="flex flex-col justify-end items-start h-full text-xl sm:text-2xl text-white">
                <div className="text-[#D97036] font-['EB_Garamond']">02</div>
                <div className="">Spicy Beef</div>
                <div className="">hearty, rich, and spicy. browned ground beef with chili-oil</div>
              </div>
            </div>
            
            {/*3*/}
            <div className="flex p-[10%] flex-col min-h-[300px] sm:min-h-0" style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("/seafood.jpg")`, backgroundSize: '280%', backgroundPosition: 'center'}}>
              <div className="flex justify-end text-6xl text-amber-300 font-['Noto_Serif_HK'] text-white "><p>鲜</p></div>
              <div className="flex flex-col justify-end items-start h-full text-xl sm:text-2xl text-white">
                <div className="text-[#D97036] font-['EB_Garamond']">03</div>
                <div className="">Seafood</div>
                <div className="">a delightful blend of fresh seafood in a rich, flavorful broth</div>
              </div>
            </div>
            
            {/*4*/}
            <div className="flex p-[10%] flex-col min-h-[300px] sm:min-h-0" style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("/ckbe.jpg")`, backgroundSize: '195%', backgroundPosition: 'center'}}>
              <div className="flex justify-end text-6xl text-amber-300 font-['Noto_Serif_HK'] text-white "><p>香</p></div>
              <div className="flex flex-col justify-end items-start h-full text-xl sm:text-2xl text-white">
                <div className="text-[#D97036] font-['EB_Garamond']">04</div>
                <div className="">Chicken & Beef</div>
                <div className="">a delicious combo of chicken and beef in Teriyaki sauce</div>
              </div>
            </div>

          </div>
        </div>


        {/*food menu*/}
        <div className="w-full min-h-screen bg-black flex flex-col ">
        <div className="text-center mb-20 mt-20">
          <div className="text-3xl font-bold">SIGNATURE</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto w-full mb-12">

         <div className="w-full  text-black flex flex-col shadow-lg h-full">
         <div className="w-full p-2 flex justify-end items-center text-center shrink-0">
         <div className="min-w-[20%] py-1 px-2 bg-yellow-50 text-[10px]">SIGNATURE</div>
        </div>
        <div className="w-full h-48 bg-cover bg-center shrink-0 " style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.6)), url("/tonkotsu.jpg")`, backgroundSize: '175%', backgroundPosition: 'center'}}></div>
        <div className="w-full bg-gray-950  flex flex-col p-5 flex-1">
        <div className="text-white text-2xl flex justify-between w-full shrink-0">
          <div className="text-3xl font-bold">Tonkotsu</div>
          <div>$17.99</div>
        </div>
        <div className=" text-white text-2xl shrink-0 my-2.5">豚骨</div>
        <div className=" text-white text-xl flex-1 py-2">Rich and creamy Japanese soup broth made by boiling pork bones for several hours until they create a deeply savory, milky white soul for your ramen.</div>
        <div className="grid grid-cols-3 gap-2 mt-4 shrink-0">
          <div className="text-white text-center py-2 border-1 ">Creamy</div>
          <div className="text-white text-center py-2 border-1">Savory</div>
          <div className="text-white text-center py-2 border-1">Rich</div>
        </div>
        </div>
        </div>

        <div className="w-full  text-black flex flex-col shadow-lg h-full">
         <div className="w-full p-2 flex justify-end items-center text-center shrink-0">
         <div className="min-w-[20%] py-1 px-2 bg-red-600 text-white text-[10px]">SPICY</div>
        </div>
        <div className="w-full h-48 bg-cover bg-center shrink-0 " style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.6)), url("/spicy.jpg")`, backgroundSize: '175%', backgroundPosition: 'center'}}></div>
        <div className="w-full bg-gray-950  flex flex-col p-5 flex-1">
        <div className="text-white text-2xl flex justify-between w-full shrink-0">
          <div className="text-3xl font-bold">Spicy Beef Brisket</div>
          <div>$17.99</div>
        </div>
        <div className=" text-white text-2xl shrink-0 my-2.5">辣牛肉</div>
        <div className=" text-white text-xl flex-1 py-2">Tender beef  in a bold, chili-infused broth for a perfect kick of heat.</div>
        <div className="grid grid-cols-3 gap-2 mt-4 shrink-0">
          <div className="text-white text-center py-2 border-1 ">Tender</div>
          <div className="text-white text-center py-2 border-1">Bold</div>
          <div className="text-white text-center py-2 border border-red-500">Spicy</div>
        </div>
        </div>
        </div>

        <div className="w-full  text-black flex flex-col shadow-lg h-full">
         <div className="w-full p-2 flex justify-end items-center text-center shrink-0">
         <div className="min-w-[20%] py-1 px-2 bg-yellow-50 text-[10px]">VEGETABLE</div>
        </div>
        <div className="w-full h-48 bg-cover bg-center shrink-0 " style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.6)), url("/veg.jpg")`, backgroundSize: '175%', backgroundPosition: 'center'}}></div>
        <div className="w-full bg-gray-950  flex flex-col p-5 flex-1">
        <div className="text-white text-2xl flex justify-between w-full shrink-0">
          <div className="text-3xl font-bold">Vegetable</div>
          <div>$12.99</div>
        </div>
        <div className=" text-white text-2xl shrink-0 my-2.5">蔬菜</div>
        <div className=" text-white text-xl flex-1 py-2">a clear or creamy plant-based broth served with a vibrant assortment of fresh vegetables</div>
        <div className="grid grid-cols-3 gap-2 mt-4 shrink-0">
          <div className="text-white text-center py-2 border-1 border-green">Veg</div>
          <div className="text-white text-center py-2 border-1">Light</div>
          <div className="text-white text-center py-2 border-1">Clean</div>
        </div>
        </div>
        </div>

        <div className="w-full  text-black flex flex-col shadow-lg h-full">
         <div className="w-full p-2 flex justify-end items-center text-center shrink-0">
         <div className="min-w-[20%] py-1 px-2 bg-yellow-50 text-[10px]">SIGNATURE</div>
        </div>
        <div className="w-full h-48 bg-cover bg-center shrink-0 " style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.6)), url("/hsh.jpg")`, backgroundSize: '175%', backgroundPosition: 'center'}}></div>
        <div className="w-full bg-gray-950  flex flex-col p-5 flex-1">
        <div className="text-white text-2xl flex justify-between w-full shrink-0">
          <div className="text-3xl font-bold">Hibachi Shrimp</div>
          <div>$13.99</div>
        </div>
        <div className=" text-white text-2xl shrink-0 my-2.5">铁板虾</div>
        <div className=" text-white text-xl flex-1 py-2">Teppanyaki-style dish featuring shrimp seared over high heat, served with salad and vegetables</div>
        <div className="grid grid-cols-3 gap-2 mt-4 shrink-0">
          <div className="text-white text-center py-2 border-1 ">Grilled</div>
          <div className="text-white text-center py-2 border-1">Juicy</div>
          <div className="text-white text-center py-2 border-1">Glossy</div>
        </div>
        </div>
        </div>


        <div className="w-full  text-black flex flex-col shadow-lg h-full">
         <div className="w-full p-2 flex justify-end items-center text-center shrink-0">
         <div className="min-w-[20%] py-1 px-2 bg-yellow-50 text-[10px]">SIGNATURE</div>
        </div>
        <div className="w-full h-48 bg-cover bg-center shrink-0 " style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.6)), url("/ckbe.jpg")`, backgroundSize: '175%', backgroundPosition: 'center'}}></div>
        <div className="w-full bg-gray-950  flex flex-col p-5 flex-1">
        <div className="text-white text-2xl flex justify-between w-full shrink-0">
          <div className="text-3xl font-bold">Chicken Beef Hibachi</div>
          <div>$15.99</div>
        </div>
        <div className=" text-white text-2xl shrink-0 my-2.5">铁板鸡和牛</div>
        <div className=" text-white text-xl flex-1 py-2">Juicy, tender Hibachi Beef and Chicken perfectly seared with a savory Teriyaki sauce</div>
        <div className="grid grid-cols-3 gap-2 mt-4 shrink-0">
          <div className="text-white text-center py-2 border-1 ">Tender</div>
          <div className="text-white text-center py-2 border-1">Grilled</div>
          <div className="text-white text-center py-2 border-1">Hearty</div>
        </div>
        </div>
        </div>


        <div className="w-full  text-black flex flex-col shadow-lg h-full">
         <div className="w-full p-2 flex justify-end items-center text-center shrink-0">
         <div className="min-w-[20%] py-1 px-2 bg-yellow-50 text-[10px]">SIGNATURE</div>
        </div>
        <div className="w-full h-48 bg-cover bg-center shrink-0 " style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.6)), url("/combo.jpg")`, backgroundSize: '155%', backgroundPosition: 'center'}}></div>
        <div className="w-full bg-gray-950  flex flex-col p-5 flex-1">
        <div className="text-white text-2xl flex justify-between w-full shrink-0">
          <div className="text-3xl font-bold">Combo LoMein</div>
          <div>$15.99</div>
        </div>
        <div className=" text-white text-2xl shrink-0 my-2.5">本楼炒面</div>
        <div className=" text-white text-xl flex-1 py-2">hearty dish of soft, stir-fried wheat noodles tossed with a mix of meats and fresh vegetables in a savory dark sauce.</div>
        <div className="grid grid-cols-3 gap-2 mt-4 shrink-0">
          <div className="text-white text-center py-2 border-1 ">Tossed</div>
          <div className="text-white text-center py-2 border-1">Savory</div>
          <div className="text-white text-center py-2 border-1">Hearty</div>
        </div>
        </div>
        </div>


      </div>
        </div>


        {/*process*/}
        <div 
          className="w-full min-h-screen flex p-6 md:p-10 lg:p-[40px]" 
          style={{ 
            backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0) 10%, rgba(0,0,0,0.8) 80%), radial-gradient(circle, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 100%), url("/re.png")', 
            backgroundSize: 'cover', 
            backgroundPosition: 'center' 
          }}
        >
          {/* Content Container */}
          {/* Changed w-[50%] to w-full for mobile, md:w-[70%] for tablets, lg:w-[50%] for desktop. Removed conflicting text-black. */}
          <div className="w-full md:w-[70%] lg:w-[50%] h-full flex flex-col text-white">
            
            <div className="mb-4 md:mb-[30px] text-[#D97036] tracking-widest font-semibold">THE PROCESS</div>
            <div className="text-4xl md:text-5xl font-bold leading-tight mb-10">How Every Bowl Comes to Life</div>
            
            <div className="flex flex-col">
              
              {/* Box 1 */}
              <div className="flex">
                {/* Added shrink-0 so the number doesn't get squished on small screens */}
                <div className="mr-6 md:mr-10 text-2xl text-amber-500 font-['EB_Garamond'] shrink-0">01</div>
                <div>
                  <div className="text-xl md:text-2xl mb-2 font-semibold">The Night Before</div>
                  {/* Changed w-[80%] to w-full on mobile. Replaced <br> with bottom margin (mb-6). */}
                  <div className="w-full md:w-[80%] text-gray-300 text-sm md:text-base mb-6">
                    Great ramen takes time. We start simmering our pork bone broth long before you even wake up, letting the rich, savory flavors build slowly overnight. No shortcuts, just time and heat.
                  </div>
                </div>
              </div>
              {/* Changed hr width to match the paragraph width above it */}
              <hr className="w-full md:w-[80%] mb-8 md:mb-[30px] opacity-20 border-t-2" />

              {/* Box 2 */}
              <div className="flex">
                <div className="mr-6 md:mr-10 text-2xl text-amber-500 font-['EB_Garamond'] shrink-0">02</div>
                <div>
                  <div className="text-xl md:text-2xl mb-2 font-semibold">The Prep</div>
                  <div className="w-full md:w-[80%] text-gray-300 text-sm md:text-base mb-6">
                    Every morning, we start fresh. prepare our signature so everything is ready for your visit.
                  </div>
                </div>
              </div>
              <hr className="w-full md:w-[80%] mb-8 md:mb-[30px] opacity-20 border-t-2" />

              {/* Box 3 */}
              <div className="flex">
                <div className="mr-6 md:mr-10 text-2xl text-amber-500 font-['EB_Garamond'] shrink-0">03</div>
                <div>
                  <div className="text-xl md:text-2xl mb-2 font-semibold">The Assembly</div>
                  <div className="w-full md:w-[80%] text-gray-300 text-sm md:text-base mb-6">
        This is where it all comes together. We drop the noodles in boiling water for the perfect bite, pour the steaming broth, and lay out toppings</div>
                </div>
              </div>
              <hr className="w-full md:w-[80%] mb-8 md:mb-[30px] opacity-20 border-t-2" />

              {/* Box 4 */}
              <div className="flex">
                <div className="mr-6 md:mr-10 text-2xl text-amber-500 font-['EB_Garamond'] shrink-0">04</div>
                <div>
                  <div className="text-xl md:text-2xl mb-2 font-semibold">The Serve</div>
                  <div className="w-full md:w-[80%] text-gray-300 text-sm md:text-base mb-6">
        Straight from our kitchen to your table. We serve your bowl piping hot—exactly the way ramen is meant to be enjoyed.</div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/*reviews*/}
        <div id="reviews">
          <Reviews/>
        </div>

        {/*open hours*/}
        <div id="hours"className="w-[100dvw] min-h-full bg-black grid grid-cols-2 gap-2 grid-rows-1 p-[20px] text-white flex items-center justify-center">
          <div className="bg-[#D97036] p-8 p-[20px] rounded-lg">
          <div className="mb-4 md:mb-[30px] uppercase tracking-widest text-sm opacity-80">Operation</div>
          <div className="text-3xl lg:text-5xl font-bold mb-2">11:30AM - 9:00PM</div>
          <div className="mb-4 font-semibold text-red-200">Tue - Sun</div>
        </div>

        {/* Closed Card */}
        <div className="bg-[#D97036] p-8 p-[20px] rounded-lg h-full">
          <div className="mb-4 md:mb-[30px] uppercase tracking-widest text-sm opacity-80">Closed</div>
          <div className="text-3xl lg:text-5xl font-bold mb-2">MONDAY</div>
        </div>
        </div>
      </div>


   {/*footer*/}
<div className="w-full bg-gray-950 flex flex-col md:flex-row p-[30px] mb-[30px] gap-10 md:gap-0">
    
    <div className="w-full md:w-1/4">
      <div className="md:mt-[50px] text-3xl mb-[20px]">Troy Hibachi Ramen</div>
      <div className="mb-[20px]">Where the story of deliciousness begins</div>
      <div className="flex h-[30px]">
        <img src="/logo.jpeg" alt="Troy Hibachi Ramen" className="mr-[10px] w-[30px] object-cover"/>
        <a href="https://www.facebook.com/p/Troy-Hibachi-Ramen-61581335927859/" target="_blank" rel="noopener noreferrer"><div className="w-[30px] border border-amber-50 items-center justify-center  flex">FB</div></a>
      </div>
    </div>

    <div className="w-full md:w-1/4">
      <div className="md:mt-[50px] mb-[20px] text-gray-400 font-semibold tracking-wider">NAVIGATE</div>
      <div className="flex flex-col">
        <a href="https://troyhibachi.fronteats.com/#/" target="_block" className="mb-[5px] hover:text-[#D97036] cursor-pointer">menu</a>
        <a href="#hours"><div className="mb-[5px] hover:text-[#D97036] cursor-pointer">hours</div></a>
        <a href="https://www.facebook.com/p/Troy-Hibachi-Ramen-61581335927859/" target="_blank" rel="noopener noreferrer"><div className="mb-[5px] hover:text-[#D97036] cursor-pointer">social</div></a>
      </div>
    </div>

    <div className="w-full md:w-1/4">
      <div className="md:mt-[50px] mb-[20px] text-gray-400 font-semibold tracking-wider">VISIT US</div>
      <div className="flex flex-col">
        <div className="mb-[5px]">901 s three notch st.</div>
        <div className="mb-[5px]">Troy Al</div>
        <div className="mb-[5px]">36079</div>
        <div className="mb-[5px]">+1 (334) 672 6611</div>
      </div>
    </div>

    <div className="w-full md:w-1/4">
      <div className="md:mt-[50px] mb-[20px] text-gray-400 font-semibold tracking-wider">POLICIES</div>
      <div className="flex flex-col">
        <Link href="/allergens" className="mb-[5px] hover:text-white cursor-pointer" target="_block"><div className="hover:text-[#D97036] cursor-pointer">allergens</div></Link>
        <Link href="/privacy" className="mb-[5px] hover:text-white cursor-pointer" target="_block"><div className="hover:text-[#D97036] cursor-pointer">privacy</div></Link>
      </div>
    </div>

</div>

      <div className="flex justify-center">
      <hr className="w-[95%] opacity-20"></hr>
      </div>
      <div className="p-[30px] text-[15px] opacity-20 flex justify-between">
        <div>&copy; {new Date().getFullYear()} Troy Hibachi Ramen. All rights reserved.</div>
        <p>Developed by{' '} <a href="https://www.linkedin.com/in/dong-liang-b28128241/" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors">Dong Liang</a></p>
      </div>

    </div>
  );
}
