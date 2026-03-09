const { documents, useCaseDocuments } = require('../data');

module.exports = (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');

    const service = (req.query.service || '').toLowerCase();

    let docIds;
    if (service.includes('driving') || service.includes('license')) {
        docIds = useCaseDocuments.driving;
    } else if (service.includes('passport')) {
        docIds = useCaseDocuments.passport;
    } else if (service.includes('bank') || service.includes('account')) {
        docIds = useCaseDocuments.bank;
    } else if (service.includes('college') || service.includes('admission')) {
        docIds = useCaseDocuments.college;
    } else if (service.includes('job') || service.includes('employment')) {
        docIds = useCaseDocuments.job;
    } else if (service.includes('scholarship')) {
        docIds = useCaseDocuments.scholarship;
    }

    let results;
    if (docIds) {
        results = documents.filter(d => docIds.includes(d.id));
    } else {
        results = documents.filter(d =>
            d.document_name.toLowerCase().includes(service) ||
            d.description.toLowerCase().includes(service)
        );
    }

    res.json({ searchTerm: service, resultsCount: results.length, results });
};
