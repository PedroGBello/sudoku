import { useState } from "react";
import Board from "./components/Board";
import "./assets/App.css";
import Button from "./components/Button";
import { generarTablero } from "../logic/sudokuLogic";
import Select from "./components/Select";
import generarHTML_Pdf from "../logic/generatorPDF";
import PrintableBoard from "./components/PrintableBoard";
function App() {
  const [dificultad, setDificultad] = useState("facil");
  function cambiarDificultad(nuevaDificultad) {
    setDificultad(nuevaDificultad);

    const nuevoTablero = generarTablero(nuevaDificultad);

    setTableroInicial(nuevoTablero);
    setTablero(nuevoTablero.map((fila) => fila.slice()));
  }
  const [tableroInicial, setTableroInicial] = useState(() => {
    const nuevo = generarTablero(dificultad);

    return nuevo;
  });
  const [tablero, setTablero] = useState(() =>
    tableroInicial.map((fila) => [...fila]),
  );

  function actualizarCasilla(fila, columna, nuevoValor) {
    const nuevoTablero = tablero.map((filaActual, i) => {
      return filaActual.map((valorActual, j) => {
        return i === fila && j === columna ? nuevoValor : valorActual;
      });
    });

    setTablero(nuevoTablero);
  }

  // Reinicia la partida actual
  function reiniciarJuego() {
    setTablero(tableroInicial.map((fila) => [...fila]));
  }

  // Genera una partida completamente nueva
  function nuevoJuego() {
    const nuevoTablero = generarTablero(dificultad);

    setTableroInicial(nuevoTablero);

    const copia = nuevoTablero.map((fila) => {
      return fila.slice();
    });

    setTablero(copia);
  }
  return (
    <div>
      <h1>Sudoku</h1>

      <section className="sudoku-container">
        <Board
          tablero={tablero}
          tableroInicial={tableroInicial}
          actualizarCasilla={actualizarCasilla}
        />

        <section className="buttons-container">
          <Button
            className="button"
            children="Reiniciar"
            onClick={reiniciarJuego}
          />

          <Button
            className="button"
            children="Nuevo Sudoku"
            onClick={nuevoJuego}
          />

          <Select tableroDificultad={cambiarDificultad} />

          <button onClick={() => generarHTML_Pdf("generadorpdf")}>
            Generar PDF
          </button>
        </section>
      </section>
      <div className="printableBoardContainer">
        <PrintableBoard tablero={tableroInicial} dificultad={dificultad} />
      </div>
    </div>
  );
}

export default App;
