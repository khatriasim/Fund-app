import Image from "next/image";

export default function Home() {
  return (
    <div className="flex justify-center flex-col h-[44vh] items-center">
      <div className="font-bold text-3xl">Fund me</div>
        <p>Fund for the good reason</p>
      <div className="">
    <button className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400">
<span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
Start now
</span>
</button>
      </div>
    </div>
  );
}
