// MediPortal demo data. ALL DATA IS FICTIONAL. Do not enter real patient information.
// Demo users (test credentials for this demo portal only; this is a public static site).
window.MP_DATA = {
  users: [
    { username: "vw.bot", password: "Mp-demo-7Kq2xV", display: "Virtual Worker (Stubber)" },
    { username: "pharmacist", password: "Mp-demo-7Kq2xV", display: "Demo Pharmacist" }
  ],

  provinces: ["Eastern Cape", "Free State", "Gauteng", "KwaZulu-Natal", "Limpopo", "Mpumalanga", "North West", "Northern Cape", "Western Cape"],

  medicalAids: {
    "Discovery Health": ["KeyCare Plus", "Classic Saver", "Classic Comprehensive", "Executive"],
    "Bonitas": ["BonCap", "BonEssential", "Standard", "BonComprehensive"],
    "Momentum Health": ["Ingwe", "Evolve", "Custom", "Summit"],
    "GEMS": ["Tanzanite One", "Beryl", "Ruby", "Emerald", "Onyx"],
    "Medshield": ["MediValue", "MediSaver", "MediPlus"],
    "Private (cash)": ["Cash patient"]
  },

  medicines: [
    { code: "AMX", name: "Amoxicillin", form: "Capsule", strengths: ["250mg", "500mg"], schedule: "S4", in_stock: true },
    { code: "ATV", name: "Atorvastatin", form: "Tablet", strengths: ["10mg", "20mg", "40mg"], schedule: "S3", in_stock: true },
    { code: "MET", name: "Metformin", form: "Tablet", strengths: ["500mg", "850mg", "1000mg"], schedule: "S3", in_stock: true },
    { code: "AML", name: "Amlodipine", form: "Tablet", strengths: ["5mg", "10mg"], schedule: "S3", in_stock: true },
    { code: "LOS", name: "Losartan", form: "Tablet", strengths: ["50mg", "100mg"], schedule: "S3", in_stock: true },
    { code: "OMP", name: "Omeprazole", form: "Capsule", strengths: ["20mg", "40mg"], schedule: "S2", in_stock: true },
    { code: "PCM", name: "Paracetamol", form: "Tablet", strengths: ["500mg"], schedule: "S0", in_stock: true },
    { code: "IBU", name: "Ibuprofen", form: "Tablet", strengths: ["200mg", "400mg"], schedule: "S1", in_stock: true },
    { code: "SAL", name: "Salbutamol Inhaler", form: "Inhaler", strengths: ["100mcg/dose"], schedule: "S2", in_stock: true },
    { code: "LEV", name: "Levothyroxine", form: "Tablet", strengths: ["50mcg", "100mcg"], schedule: "S3", in_stock: true },
    { code: "SIM", name: "Simvastatin", form: "Tablet", strengths: ["20mg", "40mg"], schedule: "S3", in_stock: true },
    { code: "HCT", name: "Hydrochlorothiazide", form: "Tablet", strengths: ["12.5mg", "25mg"], schedule: "S3", in_stock: true },
    { code: "ENA", name: "Enalapril", form: "Tablet", strengths: ["10mg", "20mg"], schedule: "S3", in_stock: true },
    { code: "PRD", name: "Prednisone", form: "Tablet", strengths: ["5mg"], schedule: "S3", in_stock: true },
    { code: "FLX", name: "Fluoxetine", form: "Capsule", strengths: ["20mg"], schedule: "S5", in_stock: true },
    { code: "MTK", name: "Montelukast", form: "Tablet", strengths: ["10mg"], schedule: "S3", in_stock: true },
    { code: "CTZ", name: "Cetirizine", form: "Tablet", strengths: ["10mg"], schedule: "S1", in_stock: true },
    { code: "INS", name: "Insulin Glargine", form: "Pen", strengths: ["100U/ml"], schedule: "S3", in_stock: false },
    { code: "SMG", name: "Semaglutide", form: "Pen", strengths: ["0.5mg", "1mg"], schedule: "S4", in_stock: false },
    { code: "AZT", name: "Azithromycin", form: "Tablet", strengths: ["250mg", "500mg"], schedule: "S4", in_stock: false }
  ],

  // Fictional patients. ID numbers start with the date of birth (YYMMDD), as SA IDs do.
  patients: [
    { id_number: "8503125012083", first_name: "Thabo", last_name: "Mokoena", dob: "1985-03-12", gender: "Male", phone: "082 555 0101", email: "thabo.demo@example.com", address: "12 Jacaranda Ave, Pretoria", province: "Gauteng", medical_aid: "Discovery Health", plan: "Classic Saver", member_number: "DH1002345" },
    { id_number: "9207220184087", first_name: "Lerato", last_name: "Naidoo", dob: "1992-07-22", gender: "Female", phone: "083 555 0202", email: "lerato.demo@example.com", address: "4 Marine Drive, Durban", province: "KwaZulu-Natal", medical_aid: "Bonitas", plan: "Standard", member_number: "BN7781203" },
    { id_number: "7611035800081", first_name: "Johan", last_name: "van der Merwe", dob: "1976-11-03", gender: "Male", phone: "084 555 0303", email: "johan.demo@example.com", address: "88 Kloof St, Cape Town", province: "Western Cape", medical_aid: "Momentum Health", plan: "Custom", member_number: "MM5520981" },
    { id_number: "0101150123086", first_name: "Aisha", last_name: "Patel", dob: "2001-01-15", gender: "Female", phone: "072 555 0404", email: "aisha.demo@example.com", address: "3 Church St, Polokwane", province: "Limpopo", medical_aid: "Private (cash)", plan: "Cash patient", member_number: "" }
  ]
};
