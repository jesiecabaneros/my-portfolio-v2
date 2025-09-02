import GridLayout from "./components/grid-layout/grid-layout";
import Image from "next/image";

export default function Home() {
  return (
    <div className="container mx-auto h-screen">
      <div className=" relative w-full h-full">
        <GridLayout />

        <div className="py-20 px-1 ">
          <div className="grid grid-cols-1 items-center md:grid-cols-2 w-full gap-10 md:h-180">
            <div>
              <Image
                src={"/jesie.png"}
                alt="profile picture"
                width={400}
                height={400}
                className="w-full h-auto "
              />
            </div>
            <div>
              <h1 className=" text-[72px] leading-5 font-bold text-slate-50">Hi, I&apos;m Jesie</h1>
              <h2 className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent text-[80px] font-extrabold">
                Frontend Dev.
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
