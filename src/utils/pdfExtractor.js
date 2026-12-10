import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.js';

// Fallback regex text extractor from raw PDF bytes
export function extractTextFromPdfFallback(binaryString) {
  const textChunks = [];
  // Match text in (text) Tj
  const tjRegex = /\(([^)]+)\)\s*Tj/g;
  let match;
  while ((match = tjRegex.exec(binaryString)) !== null) {
    textChunks.push(match[1]);
  }
  // Match text in [(t1) 20 (t2)] TJ
  const tjArrayRegex = /\[(.*?)\]\s*TJ/g;
  while ((match = tjArrayRegex.exec(binaryString)) !== null) {
    const inner = match[1];
    const subMatches = inner.match(/\(([^)]+)\)/g);
    if (subMatches) {
      const line = subMatches.map((s) => s.slice(1, -1)).join('');
      textChunks.push(line);
    }
  }

  // Also clean visible ASCII words
  if (textChunks.length === 0) {
    const rawMatches = binaryString.match(/[A-Za-z0-9,.\-_/ ]{4,}/g);
    if (rawMatches) {
      return rawMatches.filter((s) => !s.startsWith('/Font') && !s.startsWith('/Length')).join('\n');
    }
  }

  return textChunks.join(' ');
}

export async function extractTextFromFile(file) {
  if (!file) return '';

  const fileName = file.name || '';
  const extension = fileName.split('.').pop().toLowerCase();

  // Plain text
  if (extension === 'txt' || extension === 'md' || extension === 'json') {
    return await file.text();
  }

  // PDF
  if (extension === 'pdf') {
    try {
      const arrayBuffer = await file.arrayBuffer();
      // Configure worker if needed or disable
      if (typeof window !== 'undefined') {
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version || '3.11.174'}/pdf.worker.min.js`;
      }
      const loadingTask = pdfjsLib.getDocument({
        data: new Uint8Array(arrayBuffer),
        useWorkerFetch: false,
        isEvalSupported: false,
        useSystemFonts: true,
      });

      const pdf = await loadingTask.promise;
      let fullText = '';
      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item) => item.str).join(' ');
        fullText += pageText + '\n';
      }
      if (fullText.trim().length > 20) {
        return fullText.trim();
      }
    } catch (err) {
      console.warn('PDF.js text extraction error, trying fallback parser:', err);
    }

    // Fallback parser from binary string
    try {
      const text = await file.text();
      const extracted = extractTextFromPdfFallback(text);
      if (extracted && extracted.trim().length > 10) {
        return extracted;
      }
    } catch (fallbackErr) {
      console.warn('Fallback parser failed:', fallbackErr);
    }
  }

  // Fallback default
  try {
    const rawText = await file.text();
    return rawText;
  } catch (e) {
    return `Resume: ${fileName}`;
  }
}
