
-- Government Assistance Chatbot Database

DROP DATABASE IF EXISTS gov_assist;
CREATE DATABASE gov_assist;
USE gov_assist;

-- Categories of Schemes / Work
CREATE TABLE categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL
);

-- Detailed Document Information
CREATE TABLE documents (
    document_id INT AUTO_INCREMENT PRIMARY KEY,
    document_name VARCHAR(255) NOT NULL,
    description TEXT,
    file_format VARCHAR(50),
    sample_file_name VARCHAR(100),
    document_number_format VARCHAR(100),
    issued_by VARCHAR(255),
    validity_period VARCHAR(100)
);

-- Use Cases (for daily & educational document help)
CREATE TABLE use_cases (
    use_case_id INT AUTO_INCREMENT PRIMARY KEY,
    use_case_name VARCHAR(255) NOT NULL,
    category_id INT,
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

-- Map Documents to Use Cases (Many-to-Many)
CREATE TABLE use_case_documents (
    use_case_id INT,
    document_id INT,
    PRIMARY KEY (use_case_id, document_id),
    FOREIGN KEY (use_case_id) REFERENCES use_cases(use_case_id),
    FOREIGN KEY (document_id) REFERENCES documents(document_id)
);

-- Government Schemes
CREATE TABLE schemes (
    scheme_id INT AUTO_INCREMENT PRIMARY KEY,
    scheme_name VARCHAR(255) NOT NULL,
    description TEXT,
    eligibility TEXT,
    application_process TEXT,
    website_link VARCHAR(255),
    category_id INT,
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

-- Map Documents to Schemes
CREATE TABLE scheme_documents (
    scheme_id INT,
    document_id INT,
    PRIMARY KEY (scheme_id, document_id),
    FOREIGN KEY (scheme_id) REFERENCES schemes(scheme_id),
    FOREIGN KEY (document_id) REFERENCES documents(document_id)
);

-- Offices & Contact Info
CREATE TABLE offices (
    office_id INT AUTO_INCREMENT PRIMARY KEY,
    office_name VARCHAR(255) NOT NULL,
    address TEXT,
    contact VARCHAR(100),
    website VARCHAR(255)
);

-- Scheme to Office Mapping
CREATE TABLE scheme_offices (
    scheme_id INT,
    office_id INT,
    PRIMARY KEY (scheme_id, office_id),
    FOREIGN KEY (scheme_id) REFERENCES schemes(scheme_id),
    FOREIGN KEY (office_id) REFERENCES offices(office_id)
);

-- Sample Categories
INSERT INTO categories (category_name) VALUES 
('Education'), ('Employment'), ('Identity Documents'), ('Housing'), ('Travel'), ('Healthcare'), ('Women Welfare'), ('Financial Support');

-- Sample Documents
INSERT INTO documents (document_name, description, file_format, sample_file_name, document_number_format, issued_by, validity_period)
VALUES 
('Aadhaar Card', 'Unique ID issued to Indian citizens', 'PDF', 'aadhaar_card.pdf', 'XXXX-XXXX-XXXX', 'UIDAI', 'Permanent'),
('PAN Card', 'Permanent Account Number for financial identification', 'PDF', 'pan_card.pdf', 'ABCDE1234F', 'Income Tax Department', 'Permanent'),
('10th Marksheet', 'Proof of secondary education', 'PDF', 'marksheet_10th.pdf', 'Roll No / Serial No', 'Respective Education Board', 'Permanent'),
('Birth Certificate', 'Proof of birth and identity', 'PDF', 'birth_certificate.pdf', 'Reg. No / Entry No', 'Municipal Corporation', 'Permanent'),
('Income Certificate', 'Proof of income for availing benefits', 'PDF', 'income_certificate.pdf', 'IC/STATE/XXXX', 'Tehsildar Office', '1 Year'),
('Domicile Certificate', 'Proof of state residency', 'PDF', 'domicile_certificate.pdf', 'DC/STATE/YYYY', 'State Revenue Department', 'Permanent'),
('Caste Certificate', 'Proof of caste for reservation', 'PDF', 'caste_certificate.pdf', 'CC/STATE/ZZZZ', 'Tehsildar or District Magistrate', 'Permanent'),
('Bank Passbook', 'Proof of bank account', 'PDF', 'bank_passbook.pdf', 'Account No.', 'Bank', 'As per bank policy'),
('Passport Size Photo', 'Recent color photograph', 'JPEG', 'photo.jpg', 'N/A', 'Applicant', '6 months');

-- Use Cases
INSERT INTO use_cases (use_case_name, category_id) VALUES
('Passport Application', 5),
('College Admission', 1),
('Government Job Application', 2),
('Driving License Application', 5),
('Scholarship Application', 1),
('Opening Bank Account', 8);

-- Use Case to Document Mapping
INSERT INTO use_case_documents (use_case_id, document_id) VALUES
(1, 1), (1, 4), (1, 9),
(2, 1), (2, 3), (2, 9),
(3, 1), (3, 2), (3, 6), (3, 7),
(4, 1), (4, 4),
(5, 1), (5, 3), (5, 5), (5, 7),
(6, 1), (6, 2), (6, 8);

-- Government Schemes
INSERT INTO schemes (scheme_name, description, eligibility, application_process, website_link, category_id) VALUES
('PMAY - Pradhan Mantri Awas Yojana', 'Affordable housing scheme for urban poor', 'Citizen of India with no house in own name or family', 'Apply online at pmaymis.gov.in or via local urban body', 'https://pmaymis.gov.in/', 4),
('Ayushman Bharat', 'Health insurance scheme for low-income families', 'Families listed in SECC database', 'Apply via CSC or empanelled hospitals', 'https://pmjay.gov.in/', 6),
('National Scholarship Portal', 'Scholarship portal for eligible students', 'Students of SC/ST/OBC/Minorities and General with low income', 'Apply at scholarships.gov.in', 'https://scholarships.gov.in/', 1),
('Sukanya Samriddhi Yojana', 'Savings scheme for girl child', 'Parents of girl child below 10 years', 'Open account in post office or bank', 'https://india.gov.in/sukanya-samriddhi-yojana', 7),
('E-Shram Card', 'For unorganized workers', 'All unorganized workers aged 16-59 years', 'Register at eshram.gov.in or CSC', 'https://eshram.gov.in/', 2);
INSERT INTO schemes (scheme_name, description, eligibility, application_process, website_link, category_id) VALUES
('Pradhan Mantri Jan Dhan Yojana', 'Financial inclusion scheme for opening zero-balance bank accounts', 'All Indian citizens, especially those without a bank account', 'Visit nearest bank branch with ID proof or Aadhaar', 'https://pmjdy.gov.in/', 8),

('Pradhan Mantri Jeevan Jyoti Bima Yojana', 'Life insurance scheme with annual premium of ₹330', 'Indian citizens aged 18-50 with a bank account', 'Apply through your bank', 'https://jansuraksha.gov.in/', 8),

('Pradhan Mantri Suraksha Bima Yojana', 'Accidental insurance scheme with annual premium of ₹12', 'Indian citizens aged 18-70 with a bank account', 'Apply through your bank', 'https://jansuraksha.gov.in/', 8),

('Stand-Up India Scheme', 'Promotes entrepreneurship among women and SC/ST individuals', 'SC/ST or women entrepreneurs aged 18+ starting a greenfield enterprise', 'Apply through the portal or bank branch', 'https://www.standupmitra.in/', 2),

('Atal Pension Yojana', 'Retirement pension scheme for workers in unorganized sector', 'Indian citizens aged 18-40 years', 'Apply through your bank', 'https://npscra.nsdl.co.in/scheme-details.php', 8),

('PM Kisan Samman Nidhi', 'Provides ₹6,000/year to eligible farmers in 3 installments', 'Small and marginal farmers owning cultivable land', 'Register online at pmkisan.gov.in or through agriculture office', 'https://pmkisan.gov.in/', 2),

('Kisan Credit Card (KCC)', 'Credit facility for farmers to meet agricultural needs', 'All farmers involved in crop production', 'Apply through bank or cooperative society', 'https://pmkisan.gov.in/KisanCreditCard.aspx', 2),

('Digital India', 'Transform India into digitally empowered society and knowledge economy', 'Open to all citizens, but targeted initiatives vary by program', 'Participate through schemes under Digital India umbrella', 'https://digitalindia.gov.in/', 2),

('Mission Shakti', 'Umbrella scheme for empowerment and protection of women', 'Women and adolescent girls across India', 'Various sub-schemes under Ministry of Women & Child Development', 'https://wcd.nic.in/', 7),

('Swachh Bharat Mission (Urban)', 'Clean India mission focusing on sanitation and waste management', 'All citizens and ULBs', 'Urban residents participate via municipality or SBM portal', 'https://swachhbharatmission.gov.in/', 4);


-- Scheme to Document Mapping
INSERT INTO scheme_documents (scheme_id, document_id) VALUES
(1, 1), (1, 5), (1, 6),
(2, 1), (2, 5), (2, 6),
(3, 1), (3, 3), (3, 5), (3, 7),
(4, 1), (4, 4), (4, 8),
(5, 1), (5, 5);

-- Offices
INSERT INTO offices (office_name, address, contact, website) VALUES
('Municipal Office', 'City HQ, State', '1800-XYZ-123', 'https://state.gov.in/municipal'),
('CSC Center', 'Nearest CSC center', '1800-121-3468', 'https://csc.gov.in/'),
('Education Office', 'District Education Office', '1800-567-7890', 'https://educationportal.gov.in/'),
('Post Office', 'Nearest India Post Office', '1800-266-6868', 'https://www.indiapost.gov.in/');

-- Scheme to Office Mapping
INSERT INTO scheme_offices (scheme_id, office_id) VALUES
(1, 1),
(2, 2),
(3, 3),
(4, 4),
(5, 2);
