
def read_input(file_path):
    # Read input file, return valuable data
    counts = {}
    with open(file_path, 'r', encoding='utf-8') as fi:
        for line in fi:
            nbr = int(line.split()[0])
            counts[nbr] = counts.get(nbr, 0) + 1
    return counts

def main():
    # AOC D01 A
    # 1 - Find the most/least common IDs in the list
    # 2 - Multiply ids
    fp ='./d01a.txt'
    counts = read_input(fp)
    sorted_counts = sorted(counts.items(), key=lambda item:item[1])
    mult_three_max = sorted_counts[-1][0] * sorted_counts[-2][0] * sorted_counts[-3][0]
    mult_three_min = sorted_counts[0][0] * sorted_counts[1][0] * sorted_counts[2][0]
    print(f"COUNTS: {mult_three_min}")

if __name__ == '__main__':
    main()