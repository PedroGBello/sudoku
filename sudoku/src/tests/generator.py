import random

from constants import EMPTY_CELL_VALUE, SUDOKU_GRID_SIZE
from sudoku_solver import SudokuSolver


class SudokuGenerator:

    def __init__(self):
        self.solver = SudokuSolver()

    @staticmethod
    def create_matrix() -> list[list[int]]:
        return [
            [EMPTY_CELL_VALUE for _ in range(SUDOKU_GRID_SIZE)]
            for _ in range(SUDOKU_GRID_SIZE)
        ]

    @staticmethod
    def hide_numbers(matrix: list[list[int]], cells_to_hide: int) -> None:

        # Verificar que el valor de `cells_to_hide` sea válido.
        if not 0 <= cells_to_hide <= SUDOKU_GRID_SIZE * SUDOKU_GRID_SIZE:
            raise ValueError("Cantidad inválida de celdas a ocultar.")

        coordinates = [
            (y, x) for y in range(SUDOKU_GRID_SIZE) for x in range(SUDOKU_GRID_SIZE)
        ]

        random.shuffle(coordinates)

        for y, x in coordinates[:cells_to_hide]:
            matrix[y][x] = EMPTY_CELL_VALUE

    def generate(self, cells_to_hide: int = 45) -> dict:

        matrix = self.create_matrix()

        if not self.solver.solve(matrix):
            raise RuntimeError("No fue posible generar el Sudoku.")

        # Preservar la solución completa
        solution = [row.copy() for row in matrix]

        # Crear el puzzle
        self.hide_numbers(matrix, cells_to_hide)

        return {"puzzle": matrix, "solution": solution}
