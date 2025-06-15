import Image from "next/image";
import React from "react";
import site from "../OnboardingScreen/Frame 1.png";
import arrow from "../OnboardingScreen/Vector.png";
import Recycle from "../OnboardingScreen/Recycle.png";
import cart from "../OnboardingScreen/cart.png";
import gps from "../OnboardingScreen/Loc.png";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const SplashScreen2 = () => {
  return (
    <div className="w-full h-full max-h-full m-0 p-0">
      <div className="w-full m-0 p-0 block">
        <Image
          src={site}
          alt="Dumpsite"
          className="w-full m-0 p-0 object-cover"
        />
      </div>

      <div className="w-full m-0 p-0 flex justify-center items-center">
        <p className="text-[#444444] py-4 px-0 m-0 text-center font-bold">
          Cameroon generates about 6 million tons of waste yearly, help us!!
        </p>
      </div>
      <div className="text-center p-5">
        <div className="inline-block text-left text-[#212121]">
          <div className="flex gap-1 p-2">
            <Image src={gps} alt="sign" />
            <p>Report Illegal dumps with Gps</p>
          </div>
          <div className="flex gap-1 p-2">
            <Image src={Recycle} alt="sign" />
            <p>Find verified Waste collectors</p>
          </div>
          <div className="flex gap-1 p-2">
            <Image src={cart} alt="sign" />
            <p>Sell or buy recyclables</p>
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 flex justify-between items-center p-4">
        <Link href="/homepage">
          <p className="text-gray-700">Skip</p>
        </Link>
        <Link href="/homepage">
          <div className="bg-[#00A884] p-2 rounded-full">
            <ArrowRight color="white" width={16} height={16} />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default SplashScreen2;
