from dataclasses import dataclass


def read_input(fp) -> list[str]:
    # read input file, return valuable data
    with open(fp, "r", encoding="utf-8") as fi:
        return [line.rstrip("\n") for line in fi]


@dataclass
class Point:
    # point 2d
    x: int
    y: int


def main():
    # AOC D03
    lines = read_input("./d03.txt")
    tree = "#"
    squares = set()
    height = len(lines)
    width = len(lines[0])
    for i in range(len(lines)):
        for j in range(len(lines[i])):
            for side in range(1, min(height - i, width - j)):
                # vertex a {i, j}, vertex b in square diagonal {i + side, j + side}
                # those vertex are the bounding square diagonal, all rotated squares fit into a square
                for a in range(side):
                    # then wen need to find if symmetric points are trees
                    b = side - a
                    pa = Point(x=(i + a), y=j)
                    pb = Point(x=i, y=(j + b))
                    pc = Point(x=((i + side) - a), y=(j + side))
                    pd = Point(x=(i + side), y=((j + side) - b))
                    if (
                        lines[pa.x][pa.y] == tree
                        and lines[pb.x][pb.y] == tree
                        and lines[pc.x][pc.y] == tree
                        and lines[pd.x][pd.y] == tree
                    ):
                        square = tuple(sorted([(pa.x, pa.y), (pb.x, pb.y), (pc.x, pc.y), (pd.x, pd.y)]))
                        squares.add(square)
                        # print(f"Square: ({i},{j}), side={side}")
    print(f"count : {len(squares)}")


if __name__ == "__main__":
    main()
