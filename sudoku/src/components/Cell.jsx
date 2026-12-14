import {
  //validarFila,
  //validaColumna,
  //validarBloque,
  esMedio,
} from "../../logic/sudokuLogic";

function Cell({
  valor,
  fila,
  columna,
  actualizarCasilla,
  esOriginal,
  //tablero,
  par,
}) {
  let clases = "cell";

  if (par) {
    clases += " blanco";
  } else {
    clases += " gris";
  }
  if (esMedio(fila + 1, columna + 1)) {
    clases += " ESIzq";
  }
  if (esMedio(fila + 1, columna)) {
    clases += " MSup";
  }
  if (esMedio(fila + 1, columna - 1)) {
    clases += " ESDer";
  }
  if (esMedio(fila, columna + 1)) {
    clases += " MIzq";
  }
  if (esMedio(fila, columna - 1)) {
    clases += " MDer";
  }
  if (esMedio(fila - 1, columna + 1)) {
    clases += " EIIzq";
  }
  if (esMedio(fila - 1, columna - 1)) {
    clases += " EIDer";
  }
  if (esMedio(fila - 1, columna)) {
    clases += " MInf";
  }
  return (
    <input
      className={clases}
      type="text"
      value={valor !== 0 ? valor : ""}
      onChange={(e) => {
        const valorIngresado = e.target.value;
        if (/^[1-9]?$/.test(valorIngresado)) {
          actualizarCasilla(fila, columna, valorIngresado);
        }
      }}
      disabled={esOriginal}
    />
  );
}
/*if (
            validarFila(tablero, fila, columna, parseInt(valorIngresado)) &&
            validaColumna(
              tablero,
              fila,
              columna,
              parseInt(valorIngresado) &&
                validarBloque(tablero, fila, columna, parseInt(valorIngresado)),
            )
          ) {
            actualizarCasilla(fila, columna, valorIngresado);
          } else {
            alert(
              `Número ${valorIngresado} inválido. Por favor, ingrese un número del 1 al 9 que no esté repetido en la fila, columna o bloque.`,
            );
          }
        } else {
          alert("Por favor, ingrese un número del 1 al 9.");
        }*/
export default Cell;
