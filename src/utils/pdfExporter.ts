import { jsPDF } from 'jspdf';
import {
  ManuscriptSection,
  PaperReference,
  TrialResult,
} from './researchEngine';

export interface PdfExportMetadata {
  filename: string;
  pageCount: number;
  wordCount: number;
  generatedAt: string;
}

export function exportIEEEPaperToPDF(params: {
  paperTitle: string;
  authors: string;
  affiliation: string;
  journalHeader: string;
  sections: ManuscriptSection[];
  papers: PaperReference[];
  trialHistory: TrialResult[];
  activeTrial: TrialResult;
}): PdfExportMetadata {
  const {
    paperTitle,
    authors,
    affiliation,
    journalHeader,
    sections,
    papers,
    trialHistory,
    activeTrial,
  } = params;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter', // 612 x 792 pt
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 42;
  const contentWidth = pageWidth - margin * 2;
  let y = 42;

  const checkPageBreak = (neededPt: number) => {
    if (y + neededPt > pageHeight - 48) {
      doc.addPage();
      y = 46;
      // Running header on subsequent pages
      doc.setFont('times', 'italic');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(journalHeader.toUpperCase(), margin, 28);
      doc.line(margin, 32, pageWidth - margin, 32);
    }
  };

  // Running Header Page 1
  doc.setFont('times', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text(journalHeader.toUpperCase(), margin, 28);
  doc.text('IEEE TRANSACTIONS MANUSCRIPT DRAFT', pageWidth - margin, 28, { align: 'right' });
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, 33, pageWidth - margin, 33);

  y = 54;

  // Paper Title
  doc.setFont('times', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(15, 23, 42);
  const titleLines = doc.splitTextToSize(paperTitle, contentWidth - 20);
  doc.text(titleLines, pageWidth / 2, y, { align: 'center' });
  y += titleLines.length * 18 + 6;

  // Authors & Affiliation
  doc.setFont('times', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(30, 41, 59);
  doc.text(authors, pageWidth / 2, y, { align: 'center' });
  y += 14;

  doc.setFont('times', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(affiliation, pageWidth / 2, y, { align: 'center' });
  y += 20;

  // Abstract Box
  const abstractSec = sections.find((s) => s.id === 'abstract');
  if (abstractSec) {
    doc.setFont('times', 'bolditalic');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    const absText = `Abstract—${abstractSec.content}`;
    const absLines = doc.splitTextToSize(absText, contentWidth - 24);
    const boxHeight = absLines.length * 12 + 18;
    checkPageBreak(boxHeight + 12);

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.rect(margin, y - 10, contentWidth, boxHeight, 'FD');

    doc.setFont('times', 'normal');
    doc.setFontSize(9.2);
    doc.text(absLines, margin + 12, y + 2);
    y += boxHeight + 14;
  }

  // Body Sections
  const bodySecs = sections.filter((s) => s.id !== 'abstract');
  for (const sec of bodySecs) {
    checkPageBreak(36);
    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(`${sec.number}. ${sec.title.toUpperCase()}`, margin, y);
    y += 14;

    doc.setFont('times', 'normal');
    doc.setFontSize(9.8);
    doc.setTextColor(30, 41, 59);
    const paragraphs = sec.content.split(/\n+/).filter((p) => p.trim().length > 0);
    for (const para of paragraphs) {
      const lines = doc.splitTextToSize(para.trim(), contentWidth);
      checkPageBreak(lines.length * 12.5 + 8);
      doc.text(lines, margin, y);
      y += lines.length * 12.5 + 6;
    }
    y += 6;
  }

  // Empirical Closed-Loop Comparison Table
  checkPageBreak(120);
  doc.setFont('times', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('TABLE I: CLOSED-LOOP EXPERIMENTAL VERIFICATION & PARAMETER OPTIMIZATION', pageWidth / 2, y, {
    align: 'center',
  });
  y += 10;

  doc.setDrawColor(15, 23, 42);
  doc.line(margin, y, pageWidth - margin, y);
  y += 12;

  doc.setFont('courier', 'bold');
  doc.setFontSize(8.5);
  doc.text('Trial / Iteration', margin + 4, y);
  doc.text(activeTrial.primaryMetricName.slice(0, 22), margin + 165, y);
  doc.text(activeTrial.secondaryMetricName.slice(0, 22), margin + 315, y);
  doc.text('Status', margin + 455, y);
  y += 6;
  doc.line(margin, y, pageWidth - margin, y);
  y += 12;

  doc.setFont('courier', 'normal');
  const rowsToRender = trialHistory.length > 0 ? trialHistory : [activeTrial];
  for (const t of rowsToRender) {
    checkPageBreak(18);
    doc.text(t.label.slice(0, 26), margin + 4, y);
    doc.text(`${t.primaryMetricValue} ${t.primaryMetricUnit}`, margin + 165, y);
    doc.text(`${t.secondaryMetricValue} ${t.secondaryMetricUnit}`, margin + 315, y);
    doc.text(t.meetsPublicationThreshold ? 'PASS (SOTA)' : 'SUB-OPTIMAL', margin + 455, y);
    y += 13;
  }
  doc.line(margin, y - 6, pageWidth - margin, y - 6);
  y += 16;

  // References (10 Papers)
  checkPageBreak(48);
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.text('REFERENCES', margin, y);
  y += 14;

  doc.setFont('times', 'normal');
  doc.setFontSize(8.6);
  for (const p of papers) {
    const refStr = `[${p.index}] ${p.authors}, "${p.title}," ${p.venue}, ${p.year}, doi: ${p.doi}.`;
    const refLines = doc.splitTextToSize(refStr, contentWidth);
    checkPageBreak(refLines.length * 11 + 4);
    doc.text(refLines, margin, y);
    y += refLines.length * 11 + 4;
  }

  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('times', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(`Page ${i} of ${totalPages}`, pageWidth / 2, pageHeight - 24, { align: 'center' });
  }

  const safeSlug = paperTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 42);
  const filename = `${safeSlug || 'ieee_manuscript'}.pdf`;

  doc.save(filename);

  const wordCount = sections.reduce(
    (acc, s) => acc + s.content.trim().split(/\s+/).filter(Boolean).length,
    0
  );

  return {
    filename,
    pageCount: totalPages,
    wordCount,
    generatedAt: new Date().toLocaleTimeString(),
  };
}
