def read_input(fp) -> list[str]:
    # read input file, return valuable data
    with open(fp, "r", encoding="utf-8") as fi:
        return [line.rstrip("\n") for line in fi]


def main():
    # AOC D03
    lines = read_input("./d03.txt")
    tree = "#"
    square_count = 0
    height = len(lines)
    width = len(lines[0])
    for i in range(len(lines)):
        for j in range(len(lines[i])):
            if lines[i][j] != tree:
                continue
            # first vertex to try, by diagonal
            for side in range(1, min(height - i, width - j)):
                if lines[i][j + side] == tree and lines[i + side][j] == tree and lines[i + side][j + side] == tree:
                    square_count += 1
                    print(f"Square: ({i},{j}), side={side}")
    print(f"count : {square_count}")


if __name__ == "__main__":
    main()
