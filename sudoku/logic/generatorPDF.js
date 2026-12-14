import html2pdf from "html2pdf.js";

export function generarHTML_Pdf(id) {
  const elemento = document.getElementById(id);

  if (!elemento) {
    console.error("No se encontró el elemento:", id);
    return;
  }

  const opciones = {
    margin: 10,
    filename: "sudoku.pdf",

    image: {
      type: "jpeg",
      quality: 1,
    },

    html2canvas: {
      scale: 3,
      backgroundColor: "#ffffff",
      useCORS: true,
    },

    jsPDF: {
      unit: "mm",
      format: "a4",
      orientation: "portrait",
    },
  };

  html2pdf().set(opciones).from(elemento).save();
}

export default generarHTML_Pdf;
