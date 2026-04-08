import { NAVY } from "../data/data";

export default function OrderSummary({ cart, total, D }) {

  const card  = D ? "bg-[#1A2B42] border-[#1E3A5F]" : "bg-white border-slate-100";
  const tp    = D ? "text-slate-100" : "text-slate-800";
  const ts    = D ? "text-slate-400" : "text-slate-500";
  const div   = D ? "border-[#1E3A5F]" : "border-slate-100";
  const tm    = D ? "text-slate-500" : "text-slate-400";

  return (
    <div className={`${card} rounded-2xl p-5 border shadow-sm sticky top-20`}>

      <p className={`text-sm font-semibold mb-4 ${tp}`}>Order Summary</p>

      <div className={`flex justify-between text-sm mb-2 ${ts}`}>
        <span>Subtotal ({cart.length} test{cart.length > 1 ? "s" : ""})</span>
        <span>&#8377;{total}</span>
      </div>

      <div className={`flex justify-between text-sm mb-4 ${ts}`}>
        <span>Collection fee</span>
        <span className="text-emerald-500 font-medium">FREE</span>
      </div>

      <div className={`border-t pt-4 mb-5 flex justify-between font-semibold ${div} ${tp}`}>
        <span>Total</span>
        <span style={{ color: NAVY }}>&#8377;{total}</span>
      </div>

      <button
        style={{ background: NAVY }}
        className="text-white w-full py-3 rounded-xl text-sm font-medium hover:opacity-90"
      >
        Proceed to Book →
      </button>

      <p className={`text-xs text-center mt-3 flex items-center justify-center gap-1 ${tm}`}>
        <span className="w-2 h-2 rounded-full inline-block" style={{ background: NAVY }} />
        100% Secure & Confidential
      </p>

    </div>
  );
}