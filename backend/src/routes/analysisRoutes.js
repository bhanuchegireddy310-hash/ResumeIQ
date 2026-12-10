const express = require('express');
const router = express.Router();
const analysisController = require('../controllers/analysisController');
const auth = require('../middleware/auth');

// All analysis routes are protected
router.use(auth);

// POST /api/analysis/analyze
router.post('/analyze', analysisController.analyze);

// POST /api/analysis/job-match
router.post('/job-match', analysisController.jobMatch);

// GET /api/analysis/:id
router.get('/:id', analysisController.getAnalysis);

// GET /api/analysis/:id/skill-gap
router.get('/:id/skill-gap', analysisController.skillGap);

// POST /api/analysis/:id/suggestions
router.post('/:id/suggestions', analysisController.suggestions);

module.exports = router;
