import { categories, NAVY } from "../data/data";

export default function TestSection({
  cat,
  setCat,
  search,
  setSearch,
  filtered,
  inCart,
  addCart,
  remCart,
  D
}) {
  const card = D ? "bg-[#1A2B42] text-white" : "bg-white text-black";

  return (
    <>
      {/* 🔍 Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search tests..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border px-3 py-2 rounded-xl"
        />
      </div>

      {/* 📂 Categories */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            style={cat === c ? { background: NAVY, color: "white" } : {}}
            className="px-4 py-1.5 rounded-full border text-sm"
          >
            {c}
          </button>
        ))}
      </div>

      {/* 🧪 Test Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((t) => (
          <div key={t.id} className={`p-4 rounded-2xl shadow ${card}`}>
            <h3 className="font-semibold text-sm mb-1">{t.name}</h3>

            <p className="text-xs opacity-70 mb-2">{t.desc}</p>

            <p className="text-xs mb-1">
              Category: <span className="font-medium">{t.cat}</span>
            </p>

            <p className="text-xs mb-3">
              Report Time: <span className="font-medium">{t.time}</span>
            </p>

            <div className="flex justify-between items-center">
              <span style={{ color: NAVY }} className="font-semibold">
                ₹{t.price}
              </span>

              <button
                onClick={() =>
                  inCart(t.id) ? remCart(t.id) : addCart(t)
                }
                style={{ background: NAVY }}
                className="text-white px-3 py-1 rounded-lg text-xs"
              >
                {inCart(t.id) ? "Remove" : "Add"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}