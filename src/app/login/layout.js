import React, { Children } from "react";
import { Quantico } from "next/font/google";
const quantico = Quantico({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-quantico",
});

export default function LogInLayout({ children, modal }) {
  const modalExist = !!modal;
  return (
    <div className="relative min-h-screen flex justify-center items-center min-w-screen">
      <div className="border border-white min-h-120 xl:w-3/4 flex p-3 rounded-3xl">
        {children}
      </div>
      {modalExist && <div className="fixed  bg-gray-900 z-40 rounded-2xl">{modal}</div>}
    </div>
  );
}
