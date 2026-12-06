import random

from constants import EMPTY_CELL_VALUE, NUMBERS, SUBGRID_SIZE, SUDOKU_GRID_SIZE


class SudokuSolver:

    @staticmethod
    def is_row_valid(y: int, number: int, matrix: list[list[int]]) -> bool:
        return number not in matrix[y]

    @staticmethod
    def is_column_valid(x: int, number: int, matrix: list[list[int]]) -> bool:
        return all(row[x] != number for row in matrix)

    @staticmethod
    def get_square_origin(y: int, x: int) -> tuple[int, int]:
        return ((y // SUBGRID_SIZE) * SUBGRID_SIZE, (x // SUBGRID_SIZE) * SUBGRID_SIZE)

    @staticmethod
    def is_square_valid(y: int, x: int, number: int, matrix: list[list[int]]) -> bool:

        origin_y, origin_x = SudokuSolver.get_square_origin(y, x)

        for i in range(SUBGRID_SIZE):
            for j in range(SUBGRID_SIZE):
                if matrix[origin_y + i][origin_x + j] == number:
                    return False

        return True

    @classmethod
    def is_valid(cls, y: int, x: int, number: int, matrix: list[list[int]]) -> bool:

        return (
            cls.is_row_valid(y, number, matrix)
            and cls.is_column_valid(x, number, matrix)
            and cls.is_square_valid(y, x, number, matrix)
        )

    def solve(self, matrix: list[list[int]]) -> bool:

        for y in range(SUDOKU_GRID_SIZE):
            for x in range(SUDOKU_GRID_SIZE):

                if matrix[y][x] != EMPTY_CELL_VALUE:
                    continue

                numbers = list(NUMBERS)
                random.shuffle(numbers)

                for number in numbers:

                    if not self.is_valid(y, x, number, matrix):
                        continue

                    matrix[y][x] = number

                    if self.solve(matrix):
                        return True

                    # Backtracking
                    matrix[y][x] = EMPTY_CELL_VALUE

                return False

        return True
