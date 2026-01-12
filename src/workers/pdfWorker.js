
import { PDFDocument, degrees } from 'pdf-lib';

const documents = new Map(); // docId -> PDFDocument

self.onmessage = async (e) => {
    const { type, payload, messageId } = e.data;

    try {
        let result;
        switch (type) {
            case 'LOAD_DOCUMENT':
                result = await loadDocument(payload);
                break;
            case 'EXPORT_PDF':
                result = await exportPdf(payload);
                break;
            default:
                throw new Error(`Unknown message type: ${type}`);
        }

        // Return result. If result is ArrayBuffer, we should transfer it?
        // pdfBytes from save() is Uint8Array.

        let transfer = [];
        if (result instanceof Uint8Array) {
            // We can transfer the buffer
            transfer = [result.buffer];
        }

        self.postMessage({ type: 'SUCCESS', messageId, result }, transfer);
    } catch (error) {
        console.error('Worker Error:', error);
        self.postMessage({ type: 'ERROR', messageId, error: error.message });
    }
};

async function loadDocument({ docId, buffer }) {
    // Load the PDF with pdf-lib
    // pdf-lib load() creates a structured document. We keep it in memory.
    const pdfDoc = await PDFDocument.load(buffer);
    documents.set(docId, pdfDoc);
    return { pageCount: pdfDoc.getPageCount() };
}

async function exportPdf({ pages }) {
    // pages: Array of { docId, pageIndex, rotation }

    // Create a new PDF
    const newPdf = await PDFDocument.create();

    // Optimization: Group pages by source doc to minimize copyPages calls?
    // CopyPages is relatively cheap but doing it one by one is fine for now.

    for (const pageRef of pages) {
        const sourceDoc = documents.get(pageRef.docId);
        if (!sourceDoc) throw new Error(`Document ${pageRef.docId} not found in worker`);

        // Copy the page
        const [copiedPage] = await newPdf.copyPages(sourceDoc, [pageRef.pageIndex]);

        // Apply rotation
        // Get existing rotation
        const currentRotation = copiedPage.getRotation().angle;
        // Add user rotation
        copiedPage.setRotation({ type: 'degrees', angle: currentRotation + (pageRef.rotation || 0) });

        newPdf.addPage(copiedPage);
    }

    const pdfBytes = await newPdf.save();
    return pdfBytes;
}
