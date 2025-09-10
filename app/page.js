import Image from "next/image";

export default function Home() {
  return (
    <>
    <div className="flex justify-center gap-2 flex-col h-[44vh] items-center">
      <div className="font-bold text-3xl flex items-center">Fund me <lord-icon
    src="https://cdn.lordicon.com/jwmqentq.json"
    trigger="loop"
    delay="1500"
    stroke="light"
    state="in-reveal"
    colors="primary:#121331,secondary:#faefd1,tertiary:#ffc738"
    className="w-16 h-16">
</lord-icon></div>
        <p className="text-2xl">Fund for the good reason</p>
      <div className="">
    <button className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400">
<span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
Start now
</span>
</button>
    <button className="ml-4 relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400">
<span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
Read More
</span>
</button>
      </div>
    </div>
      <div className="bg-black h-1 opacity-42">
      </div>
      <div className="">
        <h1 className="text-2xl font-bold text-center my-4">Fans can support and help 24/7</h1>
        <div className="flex gap-18 justify-evenly items-center text-center">
        <div className="item space-y-3">
         <lord-icon
    src="https://cdn.lordicon.com/yepiihdb.json"
    trigger="loop"
    delay="1000"
    state="in-reveal"
    colors="primary:#000000,secondary:#e83a30"
    className="w-24 h-24">
</lord-icon>
<p>FUnd YOurself</p>
        </div>
        <div className="item space-y-3">
<lord-icon
    src="https://cdn.lordicon.com/kkdnopsh.json"
    trigger="loop"
    delay="1000"
    stroke="light"
    state="hover-spending" className="w-24 h-24">
</lord-icon>
<p>FUnd me some</p>
        </div>
                <div className="item space-y-3">
          <lord-icon
    src="https://cdn.lordicon.com/xvmmqwjv.json"
    trigger="hover"
    stroke="light"
    colors="primary:#5c0a33,secondary:#f28ba8,tertiary:#ffc738,quaternary:#4bb3fd,quinary:#faefd1 "className="w-24 h-24"
  >
</lord-icon>
<p>Share with eachother</p>
        </div>

      </div>
      </div>
    </>
  );
}
