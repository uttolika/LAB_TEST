export const NAVY = "#2D3580";

export const categories = ["All", "Blood", "Heart", "Diabetes","Liver","thyroid","kidney","Vitamin","Cardiology",];

export const tests = [
  {
    id: 1,
    name: "Complete Blood Count",
    cat: "Blood",
    price: 300,
    time: "24 hrs",
    desc: "Measures overall health and detects disorders"
  },
  {
    id: 2,
    name: "Blood Sugar Test",
    cat: "Diabetes",
    price: 200,
    time: "12 hrs",
    desc: "Checks glucose level"
  },
  {
    id: 3,
    name: "Lipid Profile",
    cat: "Heart",
    price: 500,
    time: "24 hrs",
    desc: "Measures cholesterol levels"
  },
  {
   id: 4,
    name: "Liver Function Test (LFT)",
    cat: "Liver",
    price: 500,
    time: "8 hrs",
    desc: "SGOT, SGPT, Bilirubin, ALP" 
  },
  {
    id: 5,
    name: "Thyroid Profile (T3,T4,TSH)",
    cat: "thyroid",
    price: 450,
    time: "12 hrs",
    desc: "Complete thyroid function panel "
  },
  {
    id: 6,
    name: " Vitamin D & B12",
    cat: "Vitamin",
    price: 450,
    time: "12 hrs",
    desc: "Deficiency check panel"
  },
  {
    id: 7,
    name: " HbA1c",
    cat: "Diabetes",
    price: 450,
    time: "10 hrs",
    desc: "3-month blood sugar average"
  },
  {
    id: 8,
    name: " Kidney Function Test (KFT)",
    cat: "kidney",
    price: 549,
    time: "10 hrs",
    desc: "Creatinine, Urea, Uric Acid "
  },


];

export const reports = [
  {
    id: "R101",
    name: "Blood Report",
    doctor: "Dr. Sharma",
    status: "Completed",
    date: "12 Feb 2026",
    results: [
      { param: "Hemoglobin", value: "13", unit: "g/dL", ref: "12-15", flag: "normal" },
      { param: "WBC", value: "11000", unit: "/µL", ref: "4000-10000", flag: "high" }
    ]
  }
];

export const flagStyle = {
  normal: {
    label: "Normal",
    bg: "bg-green-100",
    text: "text-green-700"
  },
  high: {
    label: "High",
    bg: "bg-red-100",
    text: "text-red-700"
  },
  low: {
    label: "Low",
    bg: "bg-yellow-100",
    text: "text-yellow-700"
  }
};
