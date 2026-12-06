from generator import SudokuGenerator


def print_matrix(matrix: list[list[int]]) -> None:
    for row in matrix:
        print(row)


def main():
    generator = SudokuGenerator()

    result = generator.generate(cells_to_hide=45)

    print("Sudoku generado:")
    print_matrix(result["puzzle"])

    print("\nSolución:")
    print_matrix(result["solution"])


if __name__ == "__main__":
    main()
