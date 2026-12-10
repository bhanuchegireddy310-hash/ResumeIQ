/**
 * Resume Text Extraction Service
 * Supports PDF and DOCX files using pdf-parse and mammoth.
 */

const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const fs = require('fs');

const TextExtractorService = {
  /**
   * Extract plain text from an uploaded file buffer or path.
   * @param {string} filePath - absolute path to the uploaded file
   * @param {string} mimeType - MIME type of the file
   * @returns {Promise<string>} extracted text
   */
  async extract(filePath, mimeType) {
    const buffer = fs.readFileSync(filePath);

    if (mimeType === 'application/pdf' || filePath.endsWith('.pdf')) {
      try {
        const data = await pdfParse(buffer);
        return data.text || '';
      } catch (err) {
        console.error('[TextExtractor] PDF parse error:', err.message);
        return '';
      }
    }

    if (
      mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      filePath.endsWith('.docx')
    ) {
      try {
        const result = await mammoth.extractRawText({ buffer });
        return result.value || '';
      } catch (err) {
        console.error('[TextExtractor] DOCX parse error:', err.message);
        return '';
      }
    }

    // Plain text fallback
    try {
      return buffer.toString('utf-8');
    } catch {
      return '';
    }
  },
};

module.exports = TextExtractorService;
