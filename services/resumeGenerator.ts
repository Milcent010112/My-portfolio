import { jsPDF } from "jspdf";
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, TabStopType, TabStopPosition } from "docx";
import saveAs from "file-saver";
import { USER_INFO, EXPERIENCE, EDUCATION, SKILLS, PROJECTS, LANGUAGES } from "../constants";

// Helper for standard PDF generation logic
const createBasePDF = () => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let y = 20;

  const addText = (text: string, size: number, isBold: boolean = false, align: 'left' | 'center' = 'left', color: [number, number, number] = [0, 0, 0]) => {
    doc.setFontSize(size);
    doc.setFont("helvetica", isBold ? "bold" : "normal");
    doc.setTextColor(color[0], color[1], color[2]);
    
    if (align === 'center') {
      doc.text(text, pageWidth / 2, y, { align: 'center' });
    } else {
      doc.text(text, margin, y);
    }
    y += size / 2 + 2;
  };

  const addWrappedText = (text: string, size: number, isBold: boolean = false, color: [number, number, number] = [0, 0, 0]) => {
    doc.setFontSize(size);
    doc.setFont("helvetica", isBold ? "bold" : "normal");
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, pageWidth - margin * 2);
    doc.text(lines, margin, y);
    y += lines.length * (size / 2 + 1) + 2;
  };

  const checkPageBreak = (spaceNeeded: number = 20) => {
    if (y + spaceNeeded > doc.internal.pageSize.getHeight() - margin) {
      doc.addPage();
      y = 20;
    }
  };

  return { doc, pageWidth, margin, y: () => y, setY: (newY: number) => { y = newY; }, addText, addWrappedText, checkPageBreak };
};

export const generatePDF = () => {
  const { doc, pageWidth, margin, y, setY, addText, addWrappedText, checkPageBreak } = createBasePDF();
  let currentY = y();

  // --- HEADER ---
  addText(USER_INFO.name, 20, true, 'center');
  addText(USER_INFO.title, 12, false, 'center');
  currentY = y() + 2;
  setY(currentY);
  doc.setFontSize(9);
  doc.text(`${USER_INFO.email} | ${USER_INFO.phone} | ${USER_INFO.location}`, pageWidth / 2, currentY, { align: 'center' });
  currentY += 5;
  setY(currentY);
  doc.setTextColor(0, 0, 0); 
  doc.textWithLink("LinkedIn Profile", pageWidth / 2, currentY, { url: USER_INFO.linkedin, align: 'center' });
  currentY += 10;
  setY(currentY);

  // --- SUMMARY ---
  checkPageBreak();
  addText("AI/ML ENGINEER SUMMARY", 11, true);
  doc.setLineWidth(0.5);
  doc.line(margin, y() - 2, pageWidth - margin, y() - 2); 
  setY(y() + 2);
  addWrappedText(USER_INFO.bio, 10);
  setY(y() + 6);

  // --- SKILLS ---
  checkPageBreak();
  addText("TECHNICAL COMPETENCIES", 11, true);
  doc.line(margin, y() - 2, pageWidth - margin, y() - 2);
  setY(y() + 2);
  
  const techSkills = SKILLS.filter(s => s.category === 'AI/Data').map(s => s.name).join(", ");
  const devSkills = SKILLS.filter(s => ['Frontend', 'Backend'].includes(s.category)).map(s => s.name).join(", ");
  const certs = SKILLS.filter(s => s.category === 'Certifications').map(s => s.name).join(", ");
  
  addWrappedText(`AI & Machine Learning: ${techSkills}`, 10);
  setY(y() + 2);
  addWrappedText(`Development Stack: ${devSkills}`, 10);
  setY(y() + 2);
  if(certs) {
      addWrappedText(`Certifications: ${certs}`, 10);
      setY(y() + 2);
  }
  setY(y() + 6);

  // --- EXPERIENCE ---
  checkPageBreak();
  addText("PROFESSIONAL EXPERIENCE", 11, true);
  doc.line(margin, y() - 2, pageWidth - margin, y() - 2);
  setY(y() + 2);

  EXPERIENCE.forEach(job => {
    checkPageBreak(35);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text(job.role, margin, y());
    doc.setFont("helvetica", "normal");
    doc.text(job.period, pageWidth - margin, y(), { align: 'right' });
    setY(y() + 5);
    doc.setFont("helvetica", "italic");
    doc.text(`${job.company}, ${job.location}`, margin, y());
    setY(y() + 5);
    doc.setFont("helvetica", "normal");
    job.description.forEach(desc => {
      checkPageBreak(10);
      const bullet = `• ${desc}`;
      const lines = doc.splitTextToSize(bullet, pageWidth - margin * 2 - 5);
      doc.text(lines, margin + 5, y());
      setY(y() + lines.length * 4.5 + 1);
    });
    setY(y() + 4);
  });

  // --- PROJECTS ---
  checkPageBreak();
  addText("AI/ML PROJECT PORTFOLIO", 11, true);
  doc.line(margin, y() - 2, pageWidth - margin, y() - 2);
  setY(y() + 2);

  PROJECTS.forEach(proj => {
    checkPageBreak(25);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text(proj.title, margin, y());
    setY(y() + 5);
    doc.setFont("helvetica", "normal");
    const lines = doc.splitTextToSize(proj.description, pageWidth - margin * 2);
    doc.text(lines, margin, y());
    setY(y() + lines.length * 5);
    doc.setFontSize(9);
    doc.setFont("helvetica", "italic");
    doc.text(`Technologies: ${proj.tags.join(", ")}`, margin, y());
    setY(y() + 6);
  });

  doc.save(`${USER_INFO.name.replace(" ", "_")}_AI_ML_Resume.pdf`);
};

export const generateWord = () => {
  const children = [];

  children.push(
    new Paragraph({
      text: USER_INFO.name,
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      spacing: { after: 100 }
    }),
    new Paragraph({
      text: USER_INFO.title,
      heading: HeadingLevel.HEADING_2,
      alignment: AlignmentType.CENTER,
      spacing: { after: 100 }
    }),
    new Paragraph({
      children: [
        new TextRun({ text: `${USER_INFO.email} | ${USER_INFO.phone} | ${USER_INFO.location}` }),
      ],
      alignment: AlignmentType.CENTER,
    })
  );

  children.push(
    new Paragraph({
      text: "AI/ML PROFESSIONAL SUMMARY",
      heading: HeadingLevel.HEADING_3,
      border: { bottom: { color: "auto", space: 1, value: "single", size: 6 } },
      spacing: { after: 150 }
    }),
    new Paragraph({
      text: USER_INFO.bio,
      alignment: AlignmentType.JUSTIFIED,
      spacing: { after: 300 }
    })
  );

  const aiSkills = SKILLS.filter(s => s.category === 'AI/Data').map(s => s.name).join(", ");
  children.push(
    new Paragraph({
      text: "TECHNICAL SKILLS",
      heading: HeadingLevel.HEADING_3,
      border: { bottom: { color: "auto", space: 1, value: "single", size: 6 } },
      spacing: { after: 150 }
    }),
    new Paragraph({
      children: [
        new TextRun({ text: "AI & ML Stack: ", bold: true }),
        new TextRun({ text: aiSkills })
      ]
    }),
    new Paragraph({
      children: [
        new TextRun({ text: "Programming Languages: ", bold: true }),
        new TextRun({ text: LANGUAGES.join(", ") })
      ],
      spacing: { after: 300 }
    })
  );

  children.push(
    new Paragraph({
      text: "PROFESSIONAL EXPERIENCE",
      heading: HeadingLevel.HEADING_3,
      border: { bottom: { color: "auto", space: 1, value: "single", size: 6 } },
      spacing: { after: 150 }
    })
  );

  EXPERIENCE.forEach(job => {
    children.push(
      new Paragraph({
        children: [
          new TextRun({ text: job.role, bold: true, size: 22 }),
          new TextRun({ text: `\t${job.period}` })
        ],
        tabStops: [
          { type: TabStopType.RIGHT, position: TabStopPosition.MAX }
        ],
        spacing: { before: 100 }
      }),
      new Paragraph({
        children: [
          new TextRun({ text: `${job.company}, ${job.location}`, italics: true })
        ],
        spacing: { after: 100 }
      })
    );

    job.description.forEach(desc => {
      children.push(
        new Paragraph({
          text: desc,
          bullet: { level: 0 },
          spacing: { after: 50 }
        })
      );
    });
    children.push(new Paragraph({ text: "" }));
  });

  const doc = new Document({
    sections: [{
      properties: {},
      children: children,
    }],
  });

  Packer.toBlob(doc).then((blob) => {
    saveAs(blob, `${USER_INFO.name.replace(" ", "_")}_AI_ML_Resume.docx`);
  });
};