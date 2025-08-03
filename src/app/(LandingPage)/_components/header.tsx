"use client";

// import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex justify-between items-center py-8 px-12 max-w-7xl m-auto w-full">
      <div className="flex align-middle items-center">
        <Image src="/logo.svg" alt="logo" width={64} height={64} />
        <span className="text-2xl font-bold">ReeliciousAI</span>
      </div>
      <div>
        {/* <Button variant={"outlineGradient"} size={"lg"} className="mr-4" disabled>
          Login
        </Button>

        <Button variant={"gradient"} size={"lg"} disabled>
          Get Started
        </Button> */}
      </div>
    </header>
  );
}
