export function validarFila(tablero, fila, columna, numero) {
  for (let i = 0; i < 9; i++) {
    if (i !== columna && tablero[fila][i] === numero) {
      return false;
    }
  }
  return true;
}

export function validaColumna(tablero, fila, columna, numero) {
  for (let i = 0; i < 9; i++) {
    if (i !== fila && tablero[i][columna] === numero) {
      return false;
    }
  }
  return true;
}
export function validarBloque(tablero, fila, columna, numero) {
  const inicioFila = Math.floor(fila / 3) * 3;
  const inicioColumna = Math.floor(columna / 3) * 3;

  for (let i = inicioFila; i < inicioFila + 3; i++) {
    for (let j = inicioColumna; j < inicioColumna + 3; j++) {
      if ((i !== fila || j !== columna) && tablero[i][j] === numero) {
        return false;
      }
    }
  }

  return true;
}
export function esMedio(fila, columna) {
  const medio = [1, 4, 7];
  return medio.includes(fila) && medio.includes(columna);
}
function mezclarNumeros() {
  const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return numeros.sort(() => Math.random() - 0.5);
}

export function generarSolucion() {
  const tablero = Array.from({ length: 9 }, () => Array(9).fill(0));
  resolverSudoku(tablero);
  return tablero;
}

function resolverSudoku(tablero) {
  for (let fila = 0; fila < 9; fila++) {
    for (let columna = 0; columna < 9; columna++) {
      if (tablero[fila][columna] === 0) {
        for (const numero of mezclarNumeros()) {
          if (
            validarFila(tablero, fila, columna, numero) &&
            validaColumna(tablero, fila, columna, numero) &&
            validarBloque(tablero, fila, columna, numero)
          ) {
            tablero[fila][columna] = numero;
            if (resolverSudoku(tablero)) {
              return true;
            }
            tablero[fila][columna] = 0;
          }
        }
        return false;
      }
    }
  }

  return true;
}
export function generarTablero(dificultad = "facil") {
  const solucion = generarSolucion();
  const tablero = solucion.map((fila) => [...fila]);

  let cantidad;

  switch (dificultad) {
    case "facil":
      cantidad = 30;
      break;

    case "medio":
      cantidad = 45;
      break;

    case "dificil":
      cantidad = 60;
      break;

    default:
      cantidad = 30;
  }

  let eliminadas = 0;

  while (eliminadas < cantidad) {
    const fila = Math.floor(Math.random() * 9);
    const columna = Math.floor(Math.random() * 9);

    if (tablero[fila][columna] !== 0) {
      tablero[fila][columna] = 0;
      eliminadas++;
    }
  }

  return tablero;
}
