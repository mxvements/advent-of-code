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
    file_name = './d02.test.txt'
    order = 'roygbv'
    pattern = order[0] + read_input(file_name) # first char always r
    count = 0
    for i in range(0, len(pattern) - 1):
        current_idx = order.find(pattern[i])
        next_idx = order.find(pattern[i + 1])
        diff = next_idx - current_idx
        if diff == 0:
            count += len(order)
        elif diff > 0:
            count += diff
        elif diff < 0:
            count += len(order) + diff
    print(f"{count}")


if __name__ == '__main__':
    main()