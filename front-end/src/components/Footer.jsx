import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="md:mx-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        {/* Left section */}
        <div className="">
          <img className="mb-5 w-40" src={assets.logo} alt="" />
          <p className="w-full md:w-2/3 text-gray-600 leading-6">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Laboriosam
            ipsam dolorem repudiandae magni sunt fugiat, iste blanditiis
            maiores, in, corporis autem numquam et eius odio nobis expedita
            delectus? Obcaecati, dolorum.
          </p>
        </div>
        {/* Center section */}
        <div className="">
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        {/* Right section */}
        <div className="">
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>+1-212-456-7890</li>
            <li>prescripto@gmail.com</li>
          </ul>
        </div>
      </div>

      {/* Copyright text */}
      <div className="">
        <hr className="h-0.25 bg-gray-300 border-0" />
        <p className="py-5 text-sm text-center">
          Copyright 2025@ Prescripto - All Rights Reserved.
        </p>
      </div>
    </div>
  );
};
export default Footer;
