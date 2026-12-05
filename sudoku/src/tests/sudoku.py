import random

row = [0, 0, 0, 0, 0, 0, 0, 0, 0]
table = [row, row, row, row, row, row, row, row, row]


def print_table():
    for column in table:
        print(column)


def is_column_valid(col_coordinates: int, number: int):
    for row in table:
        if row[col_coordinates] == number:
            return False
    return True


def get_square_origin(y: int, x: int) -> list[int]:
    """
    Obtiene las coordenadas de la esquina superior izquierda del cuadrado de 3x3.
    """
    y_coord = y - (y % 3)
    x_coord = x - (x % 3)
    return [y_coord, x_coord]


def is_in_square(y: int, x: int, number: int):
    for i in range(0, 3):
        for j in range(0, 3):
            if table[y + i][x + j] == number:
                return True
    return False


def fill_row(y: int):
    # Verificar primer que no se repita un valor por columna también

    x_counter = 0
    numbers = random.sample(range(1, 10), k=9)
    pointer = -1

    while len(numbers) != 0:
        if not is_in_square(y, x_counter, numbers[-1]):
            table[y][x_counter] = numbers[-1]
            numbers.pop()
            x_counter += 1
        else:
            # Hay que ver qué corno hacer acá
            pass


def fill_table():
    for i, row in enumerate(table):
        fill_row(i)


# ==============================


fill_table()
print_table()

print("\n")

print(is_in_square(0, 0, 8))
print(get_square_origin(2, 7))
