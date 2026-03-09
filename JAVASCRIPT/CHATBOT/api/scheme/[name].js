const { schemes } = require('../data');

module.exports = (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');

    let name = (req.query.name || '').toLowerCase();

    // Normalise common aliases
    if (name.includes('pm-jay') || name.includes('pmjay') || name.includes('ayushman')) {
        name = 'ayushman';
    } else if (name.includes('pm-kisan') || name.includes('pmkisan') || name.includes('kisan')) {
        name = 'kisan';
    } else if (name.includes('awas') || name.includes('pmay') || name.includes('housing')) {
        name = 'awas';
    } else if (name.includes('jan-dhan') || name.includes('jandhan')) {
        name = 'jan dhan';
    } else if (name.includes('jeevan') || name.includes('jjby')) {
        name = 'jeevan';
    } else if (name.includes('suraksha') || name.includes('pmsby')) {
        name = 'suraksha';
    } else if (name.includes('stand') || name.includes('standup')) {
        name = 'stand-up';
    } else if (name.includes('atal') || name.includes('apy')) {
        name = 'atal';
    } else if (name.includes('digital')) {
        name = 'digital india';
    } else if (name.includes('shakti') || name.includes('mission shakti')) {
        name = 'shakti';
    } else if (name.includes('swachh') || name.includes('swachha')) {
        name = 'swachh';
    }

    const results = schemes
        .filter(s =>
            s.scheme_name.toLowerCase().includes(name) ||
            (s.description && s.description.toLowerCase().includes(name))
        )
        .map(s => ({
            scheme_name: s.scheme_name,
            description: s.description,
            eligibility_criteria: s.eligibility,
            benefits: s.application_process,
            official_website: s.website_link,
        }));

    res.json({ searchTerm: req.query.name, resultsCount: results.length, results });
};
