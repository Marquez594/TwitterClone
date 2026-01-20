"use client";

import Image from "next/image";
import Link from "next/link";
import { FloatingLabel } from "flowbite-react";
import { useEffect, useState } from "react";
export default function login() {
  return (
    <div className="w-full flex">
      <div className="flex-2">
        <h1>image</h1>
      </div>
      <div className="flex-3 p-5 border border-green-300 flex flex-col items-center gap-4">
        <h1 className="font-quant text-6xl flex-auto">Space</h1>
        <form className="flex-1 flex-col flex  justify-center gap-5 w-md">
          <FloatingLabel
            variant="outlined"
            label="Username"
            className="dark:bg-black "
          ></FloatingLabel>
          <FloatingLabel
            variant="outlined"
            label="Password"
            className="dark:bg-black "
          ></FloatingLabel>
        </form>
        <div className="flex-auto flex flex-col items-center justify-center gap-2">
          <button className="p-2 bg-white text-black w-44 rounded-2xl">
            Login
          </button>
          <p>-or-</p>
          <Link
            href="/login/signup"
            className="p-2 border border-gray-500 w-44 rounded-2xl text-center"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
