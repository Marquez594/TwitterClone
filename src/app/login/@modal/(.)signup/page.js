"use client";
import { useRouter } from "next/navigation";
import { FloatingLabel } from "flowbite-react";
import { useState } from "react";
export default function signUp() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const prev = () => {
    setStep((prev) => prev - 1);
  };
  const next = () => {
    setStep((prev) => prev + 1);
  };
  return (
    <div className="min-w-xl flex flex-col relative h-[85vh]  gap-10 items-center justify-center pb-10 rounded-[2rem]">
      <div className=" flex justify-between p-1 px-2 w-full items-center border border-white">
        <button
          onClick={() => router.back()}
          className="hover:cursor-pointer rounded-full "
        >
          X
        </button>
        <h1 className="text-2xl font-quant">Space</h1>
        <div className="w-6"></div>
      </div>
      <div className="w-3/4">
        <h1 className="text-5xl font-quant self-start">Create Account</h1>
      </div>
      <form className="flex flex-col gap-10 flex-auto items-center w-3/4 ">
        {step == 1 ? (
          <div className="flex flex-col gap-8 w-full">
            <input
              placeholder="Username"
              className="w-full p-4 border border-gray-500 text-gray-200 rounded-md focus:outline-none"
            ></input>
            <input
              type="email"
              placeholder="Email"
              className="w-full p-4 border border-gray-500 text-gray-200 rounded-md focus:outline-none"
            ></input>
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full p-4 border border-gray-500 text-gray-200 rounded-md focus:outline-none"
            ></input>
          </div>
        ) : null}
        {step == 2 ? (
          <div className="flex flex-col gap-8 w-full">
            <input
              className="w-full p-4 border border-gray-500 text-gray-200 rounded-md focus:outline-none"
              placeholder="Frist Name"
            ></input>
            <input
              className="w-full p-4 border border-gray-500 text-gray-200 rounded-md focus:outline-none"
              placeholder="Last Name"
            ></input>
            <input
              className="w-full p-4 border border-gray-500 text-gray-200 rounded-md focus:outline-none"
              placeholder="Date of Birth"
            ></input>
          </div>
        ) : null}
      </form>
      <div className=" flex-col flex p-5 w-3/4 gap-2">
        {/**Buttons */}
        <button
          className="text-xl p-2  bg-white text-black rounded-2xl font-bold hover:cursor-pointer"
          onClick={() => next()}
        >
          Next
        </button>
        {step > 1 ? (
          <button
            className="text-xl p-2 border border-gray-500 rounded-2xl font-bold hover:cursor-pointer"
            onClick={() => prev()}
          >
            Back
          </button>
        ) : null}
      </div>
    </div>
  );
}
