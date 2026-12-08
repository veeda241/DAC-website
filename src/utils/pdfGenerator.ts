/**
 * Utility to generate and download a PDF on the client side using jsPDF.
 * Dynamically imports jsPDF on demand so it does not block initial page load.
 */
export const downloadAsPDF = async (title: string, content: string, filename: string): Promise<void> => {
    try {
        const safeFilename = filename.replace(/[^a-z0-9_\-.]/gi, '_');
        const { jsPDF } = await import('jspdf');
        const doc = new jsPDF();

        // Add Title
        doc.setFontSize(22);
        doc.setTextColor(79, 70, 229);
        doc.text("DATA ANALYTICS CLUB", 20, 20);

        doc.setFontSize(16);
        doc.setTextColor(33, 37, 41);
        doc.text(title.toUpperCase().substring(0, 50), 20, 35);

        // Draw a line
        doc.setLineWidth(0.5);
        doc.setDrawColor(200, 200, 200);
        doc.line(20, 40, 190, 40);

        // Add Content
        doc.setFontSize(11);
        doc.setTextColor(51, 65, 85);

        const splitText = doc.splitTextToSize(content || "No content provided.", 170);
        doc.text(splitText, 20, 50);

        // Add footer
        const pageHeight = doc.internal.pageSize.height;
        doc.setFontSize(10);
        doc.setTextColor(150, 150, 150);
        doc.text(`Generated on ${new Date().toLocaleDateString()}`, 20, pageHeight - 10);
        doc.text(`Official DAC Report`, 160, pageHeight - 10);

        try {
            doc.save(safeFilename);
        } catch (saveError) {
            console.warn('doc.save failed, trying fallback to new tab:', saveError);
            const blobUrl = doc.output('bloburl');
            window.open(blobUrl, '_blank');
        }
    } catch (error) {
        console.error('Failed to generate PDF:', error);
        alert('An error occurred while generating the PDF.');
    }
};
