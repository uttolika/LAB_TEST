import { NAVY } from "../data/data";
import { MoonIcon, SunIcon, UserIcon, CartIcon, MailIcon, HelpIcon } from "../utils/icons";

export default function Navbar({ D, setDark, cart, setTab }) {
  return (
    <nav className={`sticky top-0 z-40 border-b ${D ? "bg-[#0F1B2D]" : "bg-white"}`}>
      
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* LOGO */}
        <span style={{ color: NAVY }} className="font-bold text-xl">
          Cureon
        </span>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3">

          {/* CONTACT */}
          <button
            style={{ background: NAVY }}
            className="hidden sm:flex items-center gap-2 text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:scale-105 transition"
          >
            <MailIcon /> Contact Us
          </button>

          {/* HELP */}
          <button className="flex items-center gap-2 border px-4 py-2 rounded-full hover:bg-gray-100 transition">
            <HelpIcon /> Help
          </button>

          {/* DARK MODE */}
          <button
            onClick={() => setDark(!D)}
            className="flex items-center justify-center w-10 h-10 border rounded-full hover:bg-gray-100 transition"
          >
            {D ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* USER */}
          <button className="flex items-center justify-center w-10 h-10 border rounded-full hover:bg-gray-100 transition">
            <UserIcon />
          </button>

          {/* CART */}
          {cart.length > 0 && (
            <button
              onClick={() => setTab("cart")}
              style={{ background: NAVY }}
              className="flex items-center gap-2 text-white px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:scale-105 transition"
            >
              <CartIcon /> {cart.length}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}