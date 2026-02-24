const pdfParse = require("pdf-parse");

async function validatePdf(fileBuffer) {
  try {
    const buffer = Buffer.from(fileBuffer);

    const data = await pdfParse(buffer);

    if (!data.text || data.text.trim().length === 0) {
      return {
        valid: false,
        message: "PDF is blank or contains no readable text",
      };
    }

    return { valid: true };
  } catch (err) {
    console.error("PDF PARSE ERROR:", err.message);
    return {
      valid: false,
      message: "Invalid or corrupted PDF file",
    };
  }
}

module.exports = validatePdf;
