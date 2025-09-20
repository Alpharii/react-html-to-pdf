import type { Route } from "./+types/home";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "HTML to PDF" },
    { name: "description", content: "Convert HTML to PDF With jsPDF" },
  ];
}

export default function Home() {
  const [htmlContent, setHtmlContent] = useState(`
    <h1 class="text-2xl font-bold">Document Header</h1>
    <p class="mt-2">Example HTML Docs</p>
  `);

  const handleDownload = () => {
    const element = document.getElementById("content-to-print");
    if (!element) return;
    console.log(element)

    html2canvas(element, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        unit: "px",
        format: [canvas.width, canvas.height],
      });
      pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
      // pdf.save("download.pdf");
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">HTML to PDF Generator</h1>

      {/* Input HTML */}
      <textarea
        value={htmlContent}
        onChange={(e) => setHtmlContent(e.target.value)}
        className="w-full max-w-2xl h-48 p-3 border rounded-md shadow-sm text-sm font-mono focus:ring-2 focus:ring-blue-500 outline-none mb-6"
        placeholder="Write in Here"
      />

      {/* Preview */}
      <div
        id="content-to-print"
        className="w-full max-w-2xl bg-white shadow-md rounded-md p-6 mb-6 border"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />

      {/* Tombol Download */}
      <button
        onClick={handleDownload}
        className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md shadow hover:bg-blue-700 transition"
      >
        Download PDF
      </button>
    </div>
  );
}
