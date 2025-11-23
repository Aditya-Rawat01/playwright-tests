'use client'
import Image from "next/image";

export default function Home() {
  function buttonClickFn() {
    console.log("clicked")
  }
  async function asyncCallFn() {
    await new Promise((res,rej)=>setTimeout(res,3000))
    console.log("waited")
  }
  return (
    <div className="flex flex-col items-center p-5 w-screen h-screen bg-white text-black">
      <p className="text-6xl">Changed title will result in failure of ci tests</p>
      <div className="w-full h-full flex flex-col items-center justify-center gap-4">
        <button className="bg-green-400 p-3 cursor-pointer rounded-2xl w-32 text-white" onClick={buttonClickFn}>Click</button>
        <button className="bg-violet-600 p-3 cursor-pointer rounded-2xl w-32 text-white" onClick={asyncCallFn}>async call</button>
      </div>
      
    </div>
  );
}
