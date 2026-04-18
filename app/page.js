import Link from "next/link";
import Image from "next/image";
import Background from "@/public/bg.png"

export default function Home() {
  return (
    <main className="mt-24">
      <Image src={Background} 
      fill 
      alt="Mountains and forests with two cabins"
      className="object-cover object-top animate-fadeIn" 
      placeholder="blur"
      quality={80}
      />

      <div className="relative z-10 text-center animate-fadeIn">
        
        <h1 className="animate-enterLeft text-8xl text-primary-50 mb-10 tracking-tight font-normal">
          Welcome to paradise.
        </h1>

        <div className="animate-enterRight">
          <Link
          href="/cabins"
          className="
          bg-accent-500 
          text-lg 
          font-semibold 
          hover:bg-accent-600 
          transition-all 
          p-2
          rounded-md
          hover:cursor-pointer
          
          ">
          Explore luxury cabins
        </Link>
        </div>
      </div>
    </main>
  );
}
