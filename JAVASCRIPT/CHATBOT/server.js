const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'gov_assist'
});

db.connect(err => {
    if (err) {
        console.error('Database connection error:', err);
    } else {
        console.log('Connected to MySQL Database');
    }
});

app.get('/test-db', (req, res) => {
    db.query('SELECT 1 as test', (err, results) => {
        if (err) {
            console.error('Database test error:', err);
            return res.status(500).json({ error: 'Database connection failed', details: err.message });
        }
        res.json({ message: 'Database connection successful', results });
    });
});


app.get('/schemes', (req, res) => {
    const query = 'SELECT * FROM schemes';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching schemes:', err);
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});


app.get('/documents/:service', (req, res) => {
    const service = req.params.service.toLowerCase();
    console.log(`Searching for documents for service: ${service}`);

    let query;
    let params;

    // Map common service requests to actual document needs
    if (service.includes('driving') || service.includes('license')) {
        // For driving license - get all documents that might be needed
        query = `
            SELECT DISTINCT d.document_name, d.description, d.file_format, 
                   d.document_number_format, d.issued_by, d.validity_period
            FROM documents d
            WHERE d.document_id IN (1, 6, 16, 19) -- Aadhaar, Birth Cert, Utility Bill, Medical Cert
            ORDER BY d.document_name
        `;
        params = [];
    } else if (service.includes('passport')) {
        // For passport - common documents needed
        query = `
            SELECT DISTINCT d.document_name, d.description, d.file_format, 
                   d.document_number_format, d.issued_by, d.validity_period
            FROM documents d
            WHERE d.document_id IN (1, 6, 5, 16, 8, 9) -- Aadhaar, Birth Cert, Voter ID, Utility Bill, 10th, 12th
            ORDER BY d.document_name
        `;
        params = [];
    } else if (service.includes('bank') || service.includes('account')) {
        
        query = `
            SELECT DISTINCT d.document_name, d.description, d.file_format, 
                   d.document_number_format, d.issued_by, d.validity_period
            FROM documents d
            WHERE d.document_id IN (1, 2, 16, 19) -- Aadhaar, PAN, Utility Bill, Medical if needed
            ORDER BY d.document_name
        `;
        params = [];
    } else {
        
        query = `
            SELECT DISTINCT d.document_name, d.description, d.file_format, 
                   d.document_number_format, d.issued_by, d.validity_period
            FROM documents d
            WHERE d.document_name LIKE ? OR d.description LIKE ?
            ORDER BY d.document_name
        `;
        params = [`%${service}%`, `%${service}%`];
    }

    console.log('Executing query:', query);
    console.log('With parameters:', params);

    db.query(query, params, (err, results) => {
        if (err) {
            console.error('Query error:', err);
            return res.status(500).json({ error: err.message });
        }
        
        console.log('Query results count:', results.length);
        
        // If no results found, search againn
        if (results.length === 0) {
            const broadQuery = `
                SELECT DISTINCT d.document_name, d.description, d.file_format, 
                       d.document_number_format, d.issued_by, d.validity_period
                FROM documents d
                WHERE d.document_name LIKE ? OR d.description LIKE ?
                ORDER BY d.document_name
            `;
            
            db.query(broadQuery, [`%${service}%`, `%${service}%`], (err2, results2) => {
                if (err2) {
                    console.error('Broad query error:', err2);
                    return res.status(500).json({ error: err2.message });
                }
                
                res.json({
                    searchTerm: service,
                    resultsCount: results2.length,
                    results: results2
                });
            });
        } else {
            res.json({
                searchTerm: service,
                resultsCount: results.length,
                results: results
            });
        }
    });
});

// Get info about a government scheme
app.get('/scheme/:name', (req, res) => {
    const name = req.params.name.toLowerCase();
    console.log(`Searching for scheme: ${name}`);

    // Map common scheme search terms
    let searchTerm = name;
    if (name.includes('pm-jay') || name.includes('pmjay') || name.includes('ayushman')) {
        searchTerm = 'ayushman';
    } else if (name.includes('pm-kisan') || name.includes('pmkisan') || name.includes('kisan')) {
        searchTerm = 'kisan';
    } else if (name.includes('awas') || name.includes('pmay') || name.includes('housing')) {
        searchTerm = 'awas';
    } else if (name.includes('jan-dhan') || name.includes('jandhan')) {
        searchTerm = 'jan dhan';
    }

    const query = `
        SELECT scheme_id, scheme_name, description, eligibility, 
               application_process, website_link, category_id
        FROM schemes 
        WHERE LOWER(scheme_name) LIKE ? OR LOWER(description) LIKE ?
        ORDER BY scheme_name
    `;

    console.log('Executing query:', query);
    console.log('With parameter:', `%${searchTerm}%`);

    db.query(query, [`%${searchTerm}%`, `%${searchTerm}%`], (err, results) => {
        if (err) {
            console.error('Query error:', err);
            return res.status(500).json({ error: err.message });
        }
        
        console.log('Query results:', results.length);
        
        // Transform results to match frontend expectations
        const transformedResults = results.map(scheme => ({
            scheme_name: scheme.scheme_name,
            description: scheme.description,
            eligibility_criteria: scheme.eligibility,
            benefits: scheme.application_process, // Using application_process as benefits info
            official_website: scheme.website_link
        }));
        
        res.json({
            searchTerm: name,
            resultsCount: transformedResults.length,
            results: transformedResults
        });
    });
});

// Get documents required for a specific scheme
app.get('/scheme-documents/:schemeId', (req, res) => {
    const schemeId = req.params.schemeId;
    
    const query = `
        SELECT d.document_name, d.description, d.file_format, 
               d.document_number_format, d.issued_by, d.validity_period
        FROM scheme_documents sd
        JOIN documents d ON sd.document_id = d.document_id
        WHERE sd.scheme_id = ?
        ORDER BY d.document_name
    `;
    
    db.query(query, [schemeId], (err, results) => {
        if (err) {
            console.error('Query error:', err);
            return res.status(500).json({ error: err.message });
        }
        
        res.json({
            schemeId: schemeId,
            resultsCount: results.length,
            results: results
        });
    });
});

// Get all categories
app.get('/categories', (req, res) => {
    const query = 'SELECT * FROM categories ORDER BY category_name';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching categories:', err);
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

// Get schemes by category
app.get('/schemes/category/:categoryId', (req, res) => {
    const categoryId = req.params.categoryId;
    
    const query = `
        SELECT s.*, c.category_name 
        FROM schemes s
        JOIN categories c ON s.category_id = c.category_id
        WHERE s.category_id = ?
        ORDER BY s.scheme_name
    `;
    
    db.query(query, [categoryId], (err, results) => {
        if (err) {
            console.error('Query error:', err);
            return res.status(500).json({ error: err.message });
        }
        
        res.json({
            categoryId: categoryId,
            resultsCount: results.length,
            results: results
        });
    });
});

// Home endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'GovAssist API is running',
        endpoints: [
            'GET /test-db - Test database connection',
            'GET /documents/:service - Get documents for service (e.g., driving, passport)',
            'GET /scheme/:name - Get scheme by name (e.g., PM-JAY, PM-KISAN)',
            'GET /schemes - Get all schemes',
            'GET /categories - Get all categories',
            'GET /schemes/category/:categoryId - Get schemes by category',
            'GET /scheme-documents/:schemeId - Get documents required for a scheme'
        ]
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Available endpoints:');
    console.log('- GET /test-db');
    console.log('- GET /schemes');
    console.log('- GET /categories');
    console.log('- GET /documents/:service (e.g., /documents/driving)');
    console.log('- GET /scheme/:name (e.g., /scheme/PM-JAY)');
});