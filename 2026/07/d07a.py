"""Solve the 2026 Advent of Code Day 7, Part A problem."""


def read_input(f) -> list[str]:
    """Read and return the input file's lines."""
    # read input file, return valuable data
    with open(f, "r", encoding="utf-8") as fi:
        return [line.rstrip("\n") for line in fi]


def rules(instructions: list[str]):
    """for each line one rule
    - 'is at'
    - 'is ... from'
    - 'is between '
    """
    parsed_rules = {}
    for instruction in instructions:
        name, expr = instruction.split(" is ", 1)
        if expr.find("at") != -1:
            data = [e.strip() for e in expr.split("at") if e.strip()]
            parsed_rules[name] = ("at", data[0])  # A : ('at', '10606,13707')
            continue
        elif expr.find("from") != -1:
            data = [e.strip() for e in expr.split("from")]
            parsed_rules[name] = ("offset", data[1], data[0])  # ("offset", reference, 'dx, dy')
            continue
        elif expr.find("between") != -1:
            data = [e.strip() for part in expr.split("between") for e in part.split("and") if e.strip()]
            parsed_rules[name] = ("between", data[0], data[1])  # ("between", first, second)
            continue
    return parsed_rules


def get_coords(coords_text: str) -> tuple[int, int]:
    """ "return coords from '9,7' text"""
    x, y = coords_text.split(",")
    return int(x), int(y)


def resolver(name, parsed_rules, cache):
    """get coords recursively"""
    if name in cache:
        return cache[name]
    rule = parsed_rules[name]
    kind = rule[0]

    if kind == "at":
        coords = rule[1]
    elif kind == "offset":
        ref, offset = rule[1], rule[2]
        base_x, base_y = get_coords(resolver(ref, parsed_rules, cache))
        dx, dy = get_coords(offset)
        coords = f"{base_x + dx},{base_y + dy}"
    else:
        first, second = rule[1], rule[2]
        x1, y1 = get_coords(resolver(first, parsed_rules, cache))
        x2, y2 = get_coords(resolver(second, parsed_rules, cache))
        coords = f"{(x1 + x2) // 2},{(y1 + y2) // 2}"
    cache[name] = coords
    return coords


def main():
    """dependency graph problem"""
    instructions = read_input("./d07.txt")
    parsed_rules = rules(instructions)
    cache = {}
    unresolved = {}
    shovel_coords = resolver("SHOVEL", parsed_rules, cache)
    print(shovel_coords)

    for name in parsed_rules:
        try:
            resolver(name, parsed_rules, cache)
        except KeyError as error:
            unresolved[name] = error.args[0]

    print(unresolved)
    
    "SEE GAUSSIAN ELIMINATION FOR PART B"
    


if __name__ == "__main__":
    main()
