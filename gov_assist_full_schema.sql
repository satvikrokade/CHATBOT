
-- Unified Government Assistance Database
DROP DATABASE IF EXISTS gov_assist;
CREATE DATABASE gov_assist;
USE gov_assist;

-- Categories (e.g., Education, Employment, etc.)
CREATE TABLE categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL
);

-- Document Master Table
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

-- Person Types (e.g., Farmer, Student, Businessman)
CREATE TABLE person_types (
    person_type_id INT AUTO_INCREMENT PRIMARY KEY,
    person_type_name VARCHAR(100) NOT NULL
);

-- Map Documents to Person Types
CREATE TABLE person_documents (
    person_type_id INT,
    document_id INT,
    PRIMARY KEY (person_type_id, document_id),
    FOREIGN KEY (person_type_id) REFERENCES person_types(person_type_id),
    FOREIGN KEY (document_id) REFERENCES documents(document_id)
);

-- Use Cases (e.g., Passport, College Admission)
CREATE TABLE use_cases (
    use_case_id INT AUTO_INCREMENT PRIMARY KEY,
    use_case_name VARCHAR(255) NOT NULL,
    category_id INT,
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

-- Map Documents to Use Cases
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

-- Offices
CREATE TABLE offices (
    office_id INT AUTO_INCREMENT PRIMARY KEY,
    office_name VARCHAR(255) NOT NULL,
    address TEXT,
    contact VARCHAR(100),
    website VARCHAR(255)
);

-- Map Schemes to Offices
CREATE TABLE scheme_offices (
    scheme_id INT,
    office_id INT,
    PRIMARY KEY (scheme_id, office_id),
    FOREIGN KEY (scheme_id) REFERENCES schemes(scheme_id),
    FOREIGN KEY (office_id) REFERENCES offices(office_id)
);
