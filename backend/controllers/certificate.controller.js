import PDFDocument from "pdfkit";

export const generateCertificate = async (req, res) => {
  const { courseId } = req.params;
  const user = req.user;

  const doc = new PDFDocument();
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=certificate.pdf`);

  doc.fontSize(24).text("Certificate of Completion", { align: "center" });
  doc.fontSize(18).text(`${user.name} has completed the course!`, { align: "center" });
  doc.text(`Course: ${courseId}`, { align: "center" });
  
  doc.end();
  doc.pipe(res);
};
