import { useState } from "react";
import { tests } from "../data/data";

import Navbar from "../components/Navbar";
import Tabs from "../components/Tabs";
import TestSection from "../components/TestSection";
import ReportsSection from "../components/ReportsSection";
import CartSection from "../components/CartSection";
import Footer from "../components/Footer";

export default function LabTestReport() {

  // 🌙 STATE (same as original file)
  const [dark, setDark] = useState(false);
  const [tab, setTab] = useState("tests");
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState([]);
  const [report, setReport] = useState(null);
  const [search, setSearch] = useState("");
  const [collect, setCollect] = useState("home");

  // 🔍 FILTER LOGIC (same as original)
  const filtered = tests.filter(
    t =>
      (cat === "All" || t.cat === cat) &&
      t.name.toLowerCase().includes(search.toLowerCase())
  );

  // 🛒 CART LOGIC (same as original)
  const addCart = t => {
    if (!cart.find(c => c.id === t.id)) {
      setCart([...cart, t]);
    }
  };

  const remCart = id => {
    setCart(cart.filter(c => c.id !== id));
  };

  const inCart = id => {
    return cart.some(c => c.id === id);
  };

  const total = cart.reduce((s, t) => s + t.price, 0);

  // 🎨 THEME (same as original)
  const D = dark;

  return (
    <div className={`min-h-screen ${D ? "bg-[#0F1B2D]" : "bg-[#DDEEFF]"}`}>

      {/* 🔝 NAVBAR */}
      <Navbar D={D} setDark={setDark} cart={cart} setTab={setTab} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">

        {/* 🔘 TABS */}
        <Tabs tab={tab} setTab={setTab} cart={cart} D={D} />

        {/* 📊 TEST SECTION */}
        {tab === "tests" && (
          <TestSection
            cat={cat}
            setCat={setCat}
            search={search}
            setSearch={setSearch}
            filtered={filtered}
            addCart={addCart}
            remCart={remCart}
            inCart={inCart}
            D={D}
          />
        )}

        {/* 📄 REPORT SECTION */}
        {tab === "reports" && (
          <ReportsSection
            report={report}
            setReport={setReport}
            D={D}
          />
        )}

        {/* 🛒 CART SECTION */}
        {tab === "cart" && (
          <CartSection
            cart={cart}
            remCart={remCart}
            setTab={setTab}
            total={total}
            collect={collect}
            setCollect={setCollect}
            D={D}
          />
        )}

        {/* 🔻 FOOTER */}
        <Footer D={D} />

      </div>
    </div>
  );
}