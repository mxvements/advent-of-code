# pylint: disable=invalid-name
"""Solve the 2026 Advent of Code Day 4, Part A problem."""


def example_transitions():
    """Example buttons
    [9] [*9] [/2] [1->9] [oct] [bksp]
    """
    return [
        lambda x: int(str(x) + "9") if x != 0 else 9,
        lambda x: x * 9,
        lambda x: x // 2,
        lambda x: int(str(x).replace("1", "9")),
        lambda x: int(oct(x).split('o')[1]),
        lambda x: int(x // 10),
    ]


def transitions():
    """[5] [*6] [1->9] [oct] [/3] [3] [*7] [bksp] [0->9]"""
    return [
        lambda x: int(str(x) + "5") if x != 0 else 5,
        lambda x: x * 6,
        lambda x: int(str(x).replace("1", "9")),
        lambda x: int(oct(x).split('o')[1]),
        lambda x: x // 3,
        lambda x: int(str(x) + "3") if x != 0 else 3,
        lambda x: x * 7,
        lambda x: int(x // 10),
        lambda x: int(str(x).replace("0", "9")),
    ]


def main():
    """Run the Day 5, Part A solution.x
    Exploracion de un espacio de estados
        estado: numero en pantalla
        transiciones: cada boton es una funcion estado -> estado
        origen: 0
        pregunta: que estdos distintos son alzanzables a distancia menor 3 del origen y cuanto suman
    no tiene sentido parsear, me escribo las transiciones a mano
    """
    different_nbrs = set()
    tr = transitions()
    level = [0] # starting point list
    
    for _i in range(0,3):
        level = [t(n) for n in level for t in tr]
        different_nbrs.update(level)

    print(f"{different_nbrs} - {sum(different_nbrs)}")



if __name__ == "__main__":
    main()
