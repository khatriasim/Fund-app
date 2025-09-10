"use client";
import React from "react";
import { useState } from "react";
import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";

const Navbar = () => {
  const { data: session } = useSession();
  const [showdropdown, setshowdropdown] = useState(false);

  return (
    <nav className="flex justify-between h-7 m-2  items-center px-4">
      <Link href={'/'}>
      <div className="logo font-bold text-lg">Fund-me...</div>
      </Link>
      
      <div className="relative mt-2">
        {session && (
          <>
            <button 
              onClick={() => setshowdropdown(!showdropdown)} onBlur={() =>{setTimeout(() => {
                setshowdropdown(false)
              }, 100); }}
              className="text-black bg-black hover:text-black hover:bg-blue-100 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2 mt-4 text-center inline-flex items-center dark:bg-blue-200 dark:hover:bg-blue-200 dark:focus:ring-blue-200" 
              type="button"
            >
              Welcome {session.user.name || session.user.email}
              <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4"/>
              </svg>
            </button>

            <div 
              className={`z-10 ${showdropdown ? "" : "hidden"} absolute right-0 top-full mt-2 bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44 border`}
            >
              <ul className="py-2 text-sm text-gray-700" aria-labelledby="dropdownHoverButton">
                <li>
                  <Link href="/dashboard" className="block px-4 py-2 hover:bg-gray-100">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/settings" className="block px-4 py-2 hover:bg-gray-100">
                    YOur Page
                  </Link>
                </li>
           
                <li>
                  <button 
                    onClick={() => {
                      signOut();
                      setshowdropdown(false);
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
                  >
                    Sign out
                  </button>
                </li>
              </ul>
            </div>
          </>
        )}


        {session && (
          <button 
            onClick={() => signOut()} // Fixed: Added parentheses to actually call the function
            className="ml-4 relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400"
          >
            <span className="relative px-5 py-1.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
              Logout
            </span>
          </button>
        )}

        {!session && (
          <Link href="/login">
            <button className="ml-4 relative inline-flex items-center justify-center p-0.5 mt-2  me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200 dark:text-white dark:hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-red-100 dark:focus:ring-red-400">
              <span className="relative px-5  py-1.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
                Login
              </span>
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;