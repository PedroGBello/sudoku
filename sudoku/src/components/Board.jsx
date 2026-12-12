import Cell from "./Cell";

function Board({ tablero, tableroInicial, actualizarCasilla }) {
  return (
    <div className="board">
      {tablero.map((fila, indiceFila) => (
        <div className="row" key={indiceFila}>
          {fila.map((valor, indiceColumna) => (
            <Cell
              key={indiceColumna}
              valor={valor}
              fila={indiceFila}
              columna={indiceColumna}
              esOriginal={tableroInicial[indiceFila][indiceColumna] !== 0}
              actualizarCasilla={actualizarCasilla}
              tablero={tablero}
              par={(indiceFila + indiceColumna) % 2 === 0}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default Board;
