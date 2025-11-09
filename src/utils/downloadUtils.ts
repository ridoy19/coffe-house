import jsPDF from 'jspdf';

export const downloadPDF = (doc: jsPDF, filename: string) => {
  try {
    doc.save(filename);
    return true;
  } catch (error) {
    console.error('PDF download failed:', error);
    return false;
  }
};