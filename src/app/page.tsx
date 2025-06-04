import Image from "next/image";
import BottomNav from "@/components/layout/BottomNav/page";
import AuthenticationApp from "./authentication/page";

export default function Home() {
  return (
    <div >
      <AuthenticationApp/>
    </div>
  );
}
