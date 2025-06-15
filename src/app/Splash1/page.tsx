import React from "react";
import TrashImg from "../OnboardingScreen/Group 1.png";
import Image from "next/image";
import Link from "next/link";
import arrow from "../OnboardingScreen/Vector.png";
import { ArrowRight } from "lucide-react";

const SplashScreen1 = () => {
  return (
    <div className="max-h-screen">
      <div className="flex items-center justify-center h-screen">
        <Image src={TrashImg} alt="trash can image" />
      </div>

      <div className="fixed bottom-0 left-0 right-0 flex justify-between items-center p-4">
        <Link href="/homepage">
          <p className="text-gray-700">Skip</p>
        </Link>
        <Link href="/Splash2">
          <div className="bg-[#00A884] p-2 rounded-full">
            <ArrowRight color="white" width={16} height={16} />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default SplashScreen1;
