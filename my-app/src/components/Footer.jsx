import { NAVY } from "../data/data";

export default function Footer({ D }) {
  return (
    
    <div className={`mt-10 flex justify-center gap-6 p-4 rounded-2xl ${D?"bg-[#1A2B42]":"bg-white"}`}>
      <span>24/7 Available Support </span>
      <span> 100% Secure & Confidential </span>
    </div>
  );
}