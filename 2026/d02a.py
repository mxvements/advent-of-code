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
    fn = './d02.test.txt'
    pattern = read_input(fn)
    print(f"{pattern}")
    

if __name__ == '__main__':
    main()