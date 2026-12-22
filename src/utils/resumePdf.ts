import { jsPDF } from 'jspdf';
import {
  EDUCATION_TIMELINE,
  INTERNSHIP_EXPERIENCE,
  PORTFOLIO_PROFILE,
  TRAINING_AND_HACKATHONS,
  VISIBLE_SKILL_CATEGORIES,
  type SocialLinks,
} from '../data/portfolioData';

export function downloadResumePdf(socialLinks?: SocialLinks): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 18;
  const contentWidth = pageWidth - marginX * 2;
  let y = 20;

  const checkPageBreak = (needed = 14) => {
    if (y + needed > 278) {
      doc.addPage();
      y = 20;
    }
  };

  const drawSectionHeading = (title: string) => {
    checkPageBreak(16);
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(14, 116, 144);
    doc.text(title.toUpperCase(), marginX, y);
    y += 2;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 6;
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  doc.text(PORTFOLIO_PROFILE.name, marginX, y);
  y += 6.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(51, 65, 85);
  doc.text(
    `${PORTFOLIO_PROFILE.degree} in ${PORTFOLIO_PROFILE.department} (${PORTFOLIO_PROFILE.year})`,
    marginX,
    y
  );
  y += 5;

  const metaLineParts = [`${PORTFOLIO_PROFILE.college}, ${PORTFOLIO_PROFILE.location}`];
  if (socialLinks?.linkedin) metaLineParts.push(`LinkedIn: ${socialLinks.linkedin}`);
  if (socialLinks?.github) metaLineParts.push(`GitHub: ${socialLinks.github}`);

  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  const metaWrapped = doc.splitTextToSize(metaLineParts.join('  |  '), contentWidth);
  doc.text(metaWrapped, marginX, y);
  y += metaWrapped.length * 4.5 + 2;

  // Career Objective & Summary
  drawSectionHeading('Career Objective');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  const summaryLines = doc.splitTextToSize(PORTFOLIO_PROFILE.resumeSummary, contentWidth);
  doc.text(summaryLines, marginX, y);
  y += summaryLines.length * 4.8 + 2;

  // Education
  drawSectionHeading('Education');
  EDUCATION_TIMELINE.forEach((edu) => {
    checkPageBreak(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    const title = edu.department ? `${edu.degree} — ${edu.department}` : edu.degree;
    doc.text(title, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(71, 85, 105);
    doc.text(edu.period, pageWidth - marginX, y, { align: 'right' });
    y += 4.8;

    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    doc.text(`${edu.institution}, ${edu.location}  ·  ${edu.scoreLabel}: ${edu.scoreValue}`, marginX, y);
    y += 6.2;
  });

  // Internship & Web Design Training
  drawSectionHeading('Internship & Web Design Training');
  checkPageBreak(24);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(`${INTERNSHIP_EXPERIENCE.role} — ${INTERNSHIP_EXPERIENCE.organization}`, marginX, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(INTERNSHIP_EXPERIENCE.duration, pageWidth - marginX, y, { align: 'right' });
  y += 5;

  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  doc.text(`Technologies Used: ${INTERNSHIP_EXPERIENCE.technologies.join(', ')}`, marginX, y);
  y += 5;

  INTERNSHIP_EXPERIENCE.responsibilities.forEach((item) => {
    checkPageBreak(7);
    const wrapped = doc.splitTextToSize(`• ${item}`, contentWidth - 2);
    doc.text(wrapped, marginX + 2, y);
    y += wrapped.length * 4.5;
  });
  y += 2;

  // Technical & Professional Skills
  drawSectionHeading('Technical & Soft Skills');
  VISIBLE_SKILL_CATEGORIES.forEach((category) => {
    checkPageBreak(9);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    const label = `${category.title}: `;
    doc.text(label, marginX, y);
    const labelWidth = doc.getTextWidth(label);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    const valueLines = doc.splitTextToSize(category.items.join(', '), contentWidth - labelWidth);
    doc.text(valueLines[0], marginX + labelWidth, y);
    for (let i = 1; i < valueLines.length; i += 1) {
      y += 4.5;
      doc.text(valueLines[i], marginX, y);
    }
    y += 5.2;
  });

  // Projects & Hackathons
  drawSectionHeading('Projects & Hackathon Participation');
  checkPageBreak(18);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);
  const projectNote = doc.splitTextToSize(
    '• Completed Independent Projects: 0 (Currently building practical web pages through ongoing Web Design Training at IDM Technology).',
    contentWidth
  );
  doc.text(projectNote, marginX, y);
  y += projectNote.length * 4.5 + 1.5;

  TRAINING_AND_HACKATHONS.forEach((item) => {
    checkPageBreak(8);
    const line = `• ${item.title} (${item.status})${item.detail ? ` — ${item.detail}` : ''}`;
    const wrapped = doc.splitTextToSize(line, contentWidth);
    doc.text(wrapped, marginX, y);
    y += wrapped.length * 4.5 + 1;
  });

  doc.save('SHANMUGALATHA_M_Resume.pdf');
}
