import React from "react";
import Navbar from "../Navbar/Navbar";
import Strowberri from "../../assets/çilek.png";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
const Hero = () => {
  const [sidebar, setSidebar] = React.useState(false);

  return (
    <main className="bg-[#7e1108]  md:py-6 md:px-12">
      <section className="relative min-h-screen bg-gradient-to-r from-[#d22715] to-[#980a07] w-full md:rounded-xl shadow-md">
        <div className="container mx-auto px-6">
          <Navbar sidebar={sidebar} setSidebar={setSidebar} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 min-h-[650px] place-items-center">
            {/* Text Container */}
            <div className="text-white space-y-4 mt-[60px] md:mt-0">
              <h1 data-aos="fade-up" className="text-3xl pl-6 md:pl-14">
                01___________
              </h1>
              <h1
                data-aos="fade-up"
                data-aos-delay="300"
                className="text-5xl font-bold uppercase text-shadow"
              >
                A healty fruit
              </h1>
              <p data-aos="fade-up" data-aos-delay="600" className="text-sm">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Similique obcaecati repellat voluptatibus quaerat, deserunt,
                accusantium qui ullam voluptates ducimus iste nesciunt suscipit
                nostrum. Quas nostrum obcaecati nobis nulla impedit nisi?
              </p>
              <button
                data-aos="fade-up"
                data-aos-delay="900"
                className="border border-white px-4 py-2 rounded-lg"
              >
                Shop Now
              </button>
            </div>
            {/* İmg Container */}
            <div>
              <img
                data-aos="zoom-in"
                src={Strowberri}
                alt=""
                className="w-[400px] lg:w-[600px] img-shadow relative z-[1]  "
              />
            </div>
            {/* Blank Container */}
            <div className="md:hidden"></div>
          </div>
        </div>
        <h1
          data-aos="zoom-out"
          className="text-center mb-10 sm:mb-60 lg:mb-40 text-[80px] text-white uppercase font-bold sm:text-[120px] md:text-[150px] xl:text-[180px] absolute bottom-0 w-full z-0 text-shadow "
        >
          berries
        </h1>
        {sidebar && (
          <div className=" absolute top-0 right-0 w-[120px] h-full bg-gradient-to-b from-[#d22715] to-[#980a07] z-10">
            <div className="w-full h-full flex flex-col justify-center items-center gap-6">
              {/* Lining */}
              <div className="w-[1px] h-[70px] bg-white "></div>
              {/* Social media */}
              <div className="inline-block p-2 rounded-full cursor-pointer border border-white text-white">
                <FaFacebookF className="text-2xl" />
              </div>
              <div className="inline-block p-2 rounded-full cursor-pointer border border-white text-white">
                <FaInstagram className="text-2xl" />
              </div>
              <div className="inline-block p-2 rounded-full cursor-pointer border border-white text-white">
                <FaLinkedinIn className="text-2xl" />
              </div>
              {/* Lining */}
              <div className="w-[1px] h-[70px] bg-white "></div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
};

export default Hero;
