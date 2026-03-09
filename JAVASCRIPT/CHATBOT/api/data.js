// All data is sourced directly from the included SQL schema (gov_assist_schema.sql).
// No external API or database connection is used at runtime.

const documents = [
  { id: 1,  document_name: "Aadhaar Card",        description: "Unique ID issued to Indian citizens",                    file_format: "PDF",  document_number_format: "XXXX-XXXX-XXXX",     issued_by: "UIDAI",                              validity_period: "Permanent" },
  { id: 2,  document_name: "PAN Card",             description: "Permanent Account Number for financial identification",  file_format: "PDF",  document_number_format: "ABCDE1234F",          issued_by: "Income Tax Department",              validity_period: "Permanent" },
  { id: 3,  document_name: "10th Marksheet",       description: "Proof of secondary education",                          file_format: "PDF",  document_number_format: "Roll No / Serial No", issued_by: "Respective Education Board",         validity_period: "Permanent" },
  { id: 4,  document_name: "Birth Certificate",    description: "Proof of birth and identity",                           file_format: "PDF",  document_number_format: "Reg. No / Entry No",  issued_by: "Municipal Corporation",              validity_period: "Permanent" },
  { id: 5,  document_name: "Income Certificate",   description: "Proof of income for availing government benefits",      file_format: "PDF",  document_number_format: "IC/STATE/XXXX",       issued_by: "Tehsildar Office",                   validity_period: "1 Year" },
  { id: 6,  document_name: "Domicile Certificate", description: "Proof of state residency",                              file_format: "PDF",  document_number_format: "DC/STATE/YYYY",       issued_by: "State Revenue Department",           validity_period: "Permanent" },
  { id: 7,  document_name: "Caste Certificate",    description: "Proof of caste for reservation purposes",               file_format: "PDF",  document_number_format: "CC/STATE/ZZZZ",       issued_by: "Tehsildar or District Magistrate",   validity_period: "Permanent" },
  { id: 8,  document_name: "Bank Passbook",        description: "Proof of bank account",                                 file_format: "PDF",  document_number_format: "Account No.",         issued_by: "Bank",                               validity_period: "As per bank policy" },
  { id: 9,  document_name: "Passport Size Photo",  description: "Recent color photograph",                               file_format: "JPEG", document_number_format: "N/A",                issued_by: "Applicant",                          validity_period: "6 months" },
];

// use_case_id → document ids  (from use_case_documents table in SQL)
const useCaseDocuments = {
  passport:    [1, 4, 9],    // Passport Application
  college:     [1, 3, 9],    // College Admission
  job:         [1, 2, 6, 7], // Government Job Application
  driving:     [1, 4],       // Driving License Application
  scholarship: [1, 3, 5, 7], // Scholarship Application
  bank:        [1, 2, 8],    // Opening Bank Account
};

const schemes = [
  {
    scheme_name: "PMAY - Pradhan Mantri Awas Yojana",
    description: "Affordable housing scheme for urban poor",
    eligibility: "Citizen of India with no house in own name or family",
    application_process: "Apply online at pmaymis.gov.in or via local urban body",
    website_link: "https://pmaymis.gov.in/",
  },
  {
    scheme_name: "Ayushman Bharat (PM-JAY)",
    description: "Health insurance scheme providing ₹5 lakh cover per family per year for low-income families",
    eligibility: "Families listed in SECC database",
    application_process: "Apply via CSC or empanelled hospitals",
    website_link: "https://pmjay.gov.in/",
  },
  {
    scheme_name: "National Scholarship Portal",
    description: "Centralised scholarship portal for eligible students",
    eligibility: "Students of SC/ST/OBC/Minorities and General category with low income",
    application_process: "Apply at scholarships.gov.in",
    website_link: "https://scholarships.gov.in/",
  },
  {
    scheme_name: "Sukanya Samriddhi Yojana",
    description: "Government-backed savings scheme for a girl child",
    eligibility: "Parents of girl child below 10 years",
    application_process: "Open account in post office or bank",
    website_link: "https://india.gov.in/sukanya-samriddhi-yojana",
  },
  {
    scheme_name: "E-Shram Card",
    description: "National database and portal for unorganized workers",
    eligibility: "All unorganized workers aged 16–59 years",
    application_process: "Register at eshram.gov.in or nearest CSC",
    website_link: "https://eshram.gov.in/",
  },
  {
    scheme_name: "Pradhan Mantri Jan Dhan Yojana",
    description: "Financial inclusion scheme for opening zero-balance bank accounts",
    eligibility: "All Indian citizens, especially those without a bank account",
    application_process: "Visit nearest bank branch with ID proof or Aadhaar",
    website_link: "https://pmjdy.gov.in/",
  },
  {
    scheme_name: "Pradhan Mantri Jeevan Jyoti Bima Yojana",
    description: "Life insurance scheme with annual premium of ₹330",
    eligibility: "Indian citizens aged 18–50 with a bank account",
    application_process: "Apply through your bank",
    website_link: "https://jansuraksha.gov.in/",
  },
  {
    scheme_name: "Pradhan Mantri Suraksha Bima Yojana",
    description: "Accidental insurance scheme with annual premium of ₹12",
    eligibility: "Indian citizens aged 18–70 with a bank account",
    application_process: "Apply through your bank",
    website_link: "https://jansuraksha.gov.in/",
  },
  {
    scheme_name: "Stand-Up India Scheme",
    description: "Promotes entrepreneurship among women and SC/ST individuals",
    eligibility: "SC/ST or women entrepreneurs aged 18+ starting a greenfield enterprise",
    application_process: "Apply through the portal or bank branch",
    website_link: "https://www.standupmitra.in/",
  },
  {
    scheme_name: "Atal Pension Yojana",
    description: "Retirement pension scheme for workers in unorganized sector",
    eligibility: "Indian citizens aged 18–40 years",
    application_process: "Apply through your bank",
    website_link: "https://npscra.nsdl.co.in/scheme-details.php",
  },
  {
    scheme_name: "PM Kisan Samman Nidhi (PM-KISAN)",
    description: "Provides ₹6,000/year to eligible farmers in 3 installments directly to bank account",
    eligibility: "Small and marginal farmers owning cultivable land",
    application_process: "Register online at pmkisan.gov.in or through agriculture office",
    website_link: "https://pmkisan.gov.in/",
  },
  {
    scheme_name: "Kisan Credit Card (KCC)",
    description: "Credit facility for farmers to meet agricultural and allied needs",
    eligibility: "All farmers involved in crop production",
    application_process: "Apply through bank or cooperative society",
    website_link: "https://pmkisan.gov.in/KisanCreditCard.aspx",
  },
  {
    scheme_name: "Digital India",
    description: "Transform India into a digitally empowered society and knowledge economy",
    eligibility: "Open to all citizens; targeted initiatives vary by programme",
    application_process: "Participate through schemes under the Digital India umbrella",
    website_link: "https://digitalindia.gov.in/",
  },
  {
    scheme_name: "Mission Shakti",
    description: "Umbrella scheme for empowerment and protection of women",
    eligibility: "Women and adolescent girls across India",
    application_process: "Various sub-schemes under Ministry of Women & Child Development",
    website_link: "https://wcd.nic.in/",
  },
  {
    scheme_name: "Swachh Bharat Mission (Urban)",
    description: "Clean India mission focusing on sanitation and solid waste management",
    eligibility: "All citizens and Urban Local Bodies",
    application_process: "Urban residents participate via municipality or SBM portal",
    website_link: "https://swachhbharatmission.gov.in/",
  },
];

module.exports = { documents, useCaseDocuments, schemes };
