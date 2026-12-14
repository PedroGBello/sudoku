function PrintableBoard({ tablero, dificultad }) {
  return (
    <div id="generadorpdf">
      <h1>Sudoku</h1>

      <p className="print-difficulty">Dificultad: {dificultad}</p>

      <div className="print-board">
        {tablero.map((fila, indiceFila) => (
          <div className="print-row" key={indiceFila}>
            {fila.map((valor, indiceColumna) => (
              <div className="print-cell" key={indiceColumna}>
                {valor !== 0 ? valor : ""}
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="print-footer">Nombre: __________________________</p>
    </div>
  );
}

export default PrintableBoard;
