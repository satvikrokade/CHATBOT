// Start server
app.listen(5000, () => {
    console.log('Server running on http://localhost:5000');
    console.log('Debug endpoints available:');
    console.log('- GET /test-db');
    console.log('- GET /test-tables');
    console.log('- GET /schemes');
    console.log('- GET /use-cases');
    console.log('- GET /documents/:use_case');
    console.log('- GET /scheme/:name');
});