# pylint: disable=invalid-name
"""Solve the 2026 Advent of Code Day 4, Part A problem."""


def read_input(f) -> list[str]:
    """Read and return the input file's lines."""
    # read input file, return valuable data
    with open(f, "r", encoding="utf-8") as fi:
        return [line.rstrip("\n") for line in fi]


def get_alphabet_without_wildcard(barcode) -> set[str]:
    """Return the distinct barcode characters, excluding wildcards."""
    wildcard = "?"
    alphabet = set()
    for c in barcode.replace(wildcard, ""):
        alphabet.add(c)
    return alphabet


def main():
    """Run the Day 4, Part A solution."""
    barcodes = read_input("./d04.txt")
    sum_instructions = 0

    for barcode in barcodes:
        alphabet = get_alphabet_without_wildcard(barcode)
        if len(alphabet) == 0:
            sum_instructions += 1 # min set of instructions
            continue

        for n in range(len(alphabet), len(barcode) +1):
            col = [""] * n
            for i in range(len(barcode)):
                col[i % n] += barcode[i]
            col_alphabet_len = [len(get_alphabet_without_wildcard(c)) for c in col]
            # si todos los len de las col del barcode son 0 o 1 (todo wildcard o solo 1 letra) -> ok
            checker =  all(l in (0,1) for l in col_alphabet_len)
            if checker:
                sum_instructions += n
                # print(f"{checker} - {n}")
                break
            # print(f"{col} - {col_alphabet_len}")
        # print(f"barcode without wildcard: {alphabet}")
    print(f"{sum_instructions}")

if __name__ == "__main__":
    main()
