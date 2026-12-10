const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// All resume routes are protected
router.use(auth);

// POST /api/resumes/upload
router.post('/upload', upload.single('resume'), resumeController.upload);

// GET /api/resumes
router.get('/', resumeController.getAll);

// GET /api/resumes/:id
router.get('/:id', resumeController.getOne);

// DELETE /api/resumes/:id
router.delete('/:id', resumeController.remove);

module.exports = router;
