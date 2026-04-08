import { reports, flagStyle, NAVY } from "../data/data";
import { ChevL, ChevR, DocIcon, DlIcon, BoltIcon } from "../utils/icons";

export default function ReportsSection({ report, setReport, D }) {

  const card  = D ? "bg-[#1A2B42] border-[#1E3A5F]" : "bg-white border-slate-100";
  const tp    = D ? "text-slate-100" : "text-slate-800";
  const ts    = D ? "text-slate-400" : "text-slate-500";
  const tm    = D ? "text-slate-500" : "text-slate-400";
  const rowBg = D ? "bg-[#0F1B2D] border-[#1E3A5F]" : "bg-slate-50 border-slate-100";

  return (
    <>
      {report ? (
        <>
          {/* 🔙 Back */}
          <button
            onClick={() => setReport(null)}
            className={`flex items-center gap-1.5 text-sm mb-5 ${ts}`}
          >
            <ChevL /> Back to Reports
          </button>

          {/* 📄 Report Details */}
          <div className={`${card} rounded-2xl border overflow-hidden shadow-sm`}>

            {/* Header */}
            <div className="px-6 py-5 text-white" style={{ background: NAVY }}>
              <div className="flex justify-between flex-wrap gap-3">
                <div>
                  <p className="text-blue-200 text-xs mb-1">Report ID: {report?.id}</p>
                  <h2 className="text-lg font-semibold">{report?.name}</h2>
                  <p className="text-blue-200 text-sm mt-1">{report?.doctor}</p>
                </div>

                <div className="text-right">
                  <span className="bg-emerald-400 text-white text-xs px-3 py-1 rounded-full">
                    {report?.status}
                  </span>
                  <p className="text-blue-200 text-xs mt-2">{report?.date}</p>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="p-6">
              <h3 className={`text-sm font-semibold mb-4 ${tp}`}>Test Results</h3>

              <div className="space-y-2.5">
                {report?.results?.map((r, i) => {

                  // ✅ SAFE FLAG HANDLING
                  const fc = flagStyle?.[r.flag] || {
                    label: "Unknown",
                    bg: "bg-gray-100",
                    text: "text-gray-600"
                  };

                  return (
                    <div
                      key={i}
                      className={`flex justify-between p-3 rounded-xl border ${rowBg}`}
                    >
                      <div>
                        <p className={`text-sm font-medium ${tp}`}>{r.param}</p>
                        <p className={`text-xs ${tm}`}>
                          Ref: {r.ref} {r.unit}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-semibold ${tp}`}>
                          {r.value}
                        </span>

                        <span
                          className={`text-xs px-2 py-1 rounded-full ${fc.bg} ${fc.text}`}
                        >
                          {fc.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 🤖 AI Insight */}
              <div
                className={`mt-5 p-4 rounded-xl border ${
                  D ? "bg-blue-900/20 border-blue-800/40" : "bg-blue-50 border-blue-100"
                }`}
              >
                <p className="text-xs font-semibold mb-1 flex items-center gap-1 text-blue-700">
                  <BoltIcon /> AI Health Insight
                </p>

                <p className="text-xs text-blue-700">
                  Most values are normal. Slight elevation in WBC may indicate infection.
                </p>
              </div>

              {/* 📥 Download */}
              <button
                style={{ background: NAVY }}
                className="mt-5 w-full text-white py-3 rounded-xl text-sm"
              >
                <DlIcon /> Download PDF Report
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          <h2 className={`text-base font-semibold mb-4 ${tp}`}>Your Reports</h2>

          <div className="space-y-3">
            {reports?.map((rep) => (
              <div
                key={rep.id}
                onClick={() => setReport(rep)}
                className={`${card} p-4 rounded-2xl shadow-sm cursor-pointer flex justify-between`}
              >
                <div className="flex gap-3">
                  <DocIcon />
                  <div>
                    <p className={`text-sm font-semibold ${tp}`}>{rep.name}</p>
                    <p className={`text-xs ${tm}`}>
                      {rep.date} · {rep.doctor}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
                    {rep.status}
                  </span>
                  <ChevR />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}