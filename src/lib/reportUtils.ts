import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

export const generateReportPDF = (title: string, data: any, user: string) => {
  const doc = new jsPDF();
  const timestamp = new Date().toLocaleString('id-ID');

  // Header Template
  doc.setFontSize(18);
  doc.setTextColor(0, 150, 136);
  doc.text('NEXAOPS OPERATIONAL REPORT', 105, 15, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setTextColor(100);
  doc.text(title, 105, 22, { align: 'center' });
  
  doc.setLineWidth(0.5);
  doc.line(20, 25, 190, 25);

  // Metadata
  doc.setFontSize(10);
  doc.setTextColor(0);
  doc.text(`Dicetak Oleh: ${user}`, 20, 35);
  doc.text(`Waktu Cetak: ${timestamp}`, 20, 40);

  // Table Data
  const tableRows = Object.entries(data).map(([key, value]) => [
    key.toUpperCase().replace(/_/g, ' '),
    value?.toString() || '-'
  ]);

  (doc as any).autoTable({
    startY: 45,
    head: [['PARAMETER', 'VALUE']],
    body: tableRows,
    theme: 'striped',
    headStyles: { fillColor: [0, 150, 136] },
    alternateRowStyles: { fillColor: [240, 240, 240] },
  });

  // Footer / Signature
  const finalY = (doc as any).lastAutoTable.finalY + 20;
  doc.text('Tanda Tangan Petugas / SPV:', 20, finalY);
  doc.line(20, finalY + 15, 70, finalY + 15);
  doc.text(`(${user})`, 20, finalY + 20);

  doc.save(`Laporan_${title.replace(/\s+/g, '_')}_${new Date().getTime()}.pdf`);
};
