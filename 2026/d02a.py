def read_input(fp):
    # Read input file, return valuable data
    # for D02 input is a single line of a pattern
    pattern = ''
    with open(fp, 'r', encoding='utf-8') as fi:
        for line in fi:
            pattern = line
    return pattern


def main():
    # ACO D02
    file_name = './d02.txt'
    pattern = read_input(file_name)
    order = 'roygbv'
    count = 0
    for i in range(-1, len(pattern) - 1):
        current_idx = 0 if i == -1 else order.find(pattern[i])
        next_idx = order.find(pattern[i + 1])
        diff = next_idx - current_idx
        if diff == 0:
            count += len(order)
        elif diff > 0:
            count += diff
        elif diff < 0:
            count += len(order) + diff
    print(f"{pattern} : {count}")


if __name__ == '__main__':
    main()