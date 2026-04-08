import { NAVY } from "../data/data";

export default function Tabs({ tab, setTab, cart, D }) {
  return (
    <div className={`flex gap-1 rounded-2xl p-1 mb-6 ${D?"bg-[#1A2B42]":"bg-white"}`}>
      {["tests","reports","cart"].map(t => (
        <button key={t}
          onClick={()=>setTab(t)}
          style={tab===t ? {background:NAVY} : {}}
          className={`px-5 py-2 rounded-xl ${tab===t ? "text-white":"text-gray-500"}`}>
          {t === "cart" ? `Cart (${cart.length})` : t}
        </button>
      ))}
    </div>
  );
}