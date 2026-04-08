import { NAVY } from "../data/data";
import { CartIcon, XIcon } from "../utils/icons";
import OrderSummary from "./OrderSummary";

export default function CartSection({ cart, remCart, setTab, D }) {

  const card = D ? "bg-[#1A2B42] border-[#1E3A5F]" : "bg-white border-slate-100";
  const tp   = D ? "text-slate-100" : "text-slate-800";
  const tm   = D ? "text-slate-500" : "text-slate-400";

  const total = cart.reduce((s, t) => s + t.price, 0);

  return (
    <>
      <h2 className={`text-base font-semibold mb-4 ${tp}`}>Your Cart</h2>

      {cart.length === 0 ? (
        <div className={`${card} p-10 text-center rounded-2xl`}>
          <CartIcon />
          <p className={`text-sm ${tm}`}>No tests added yet</p>

          <button
            onClick={() => setTab("tests")}
            className="mt-3 text-sm font-medium"
            style={{ color: NAVY }}
          >
            Browse Tests →
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Left */}
          <div className="lg:col-span-2 space-y-3">
            {cart.map((t) => (
              <div
                key={t.id}
                className={`${card} p-4 rounded-2xl flex justify-between`}
              >
                <div>
                  <p className={`text-sm font-semibold ${tp}`}>{t.name}</p>
                  <p className={`text-xs ${tm}`}>
                    {t.cat} · {t.time}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span style={{ color: NAVY }}>&#8377;{t.price}</span>

                  <button onClick={() => remCart(t.id)}>
                    <XIcon />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right */}
          <OrderSummary cart={cart} total={total} D={D} />

        </div>
      )}
    </>
  );
}