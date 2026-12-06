"""Solve the 2026 Advent of Code Day 6, Part A problem."""
from collections import deque
# pylint: disable=invalid-name



def read_input(f) -> list[str]:
    """Read and return the input file's lines."""
    # read input file, return valuable data
    with open(f, "r", encoding="utf-8") as fi:
        return [line.rstrip("\n") for line in fi]


def bfs(graph, node):
    """generate distances graph with bfs"""
    distances = {node: 0}
    queue = deque([node]) # double ended qeue, LIFO
    side_len = 0
    while queue:
        current = queue.popleft()
        for connection in graph[current]:
            if connection not in distances:
                distances[connection] = distances[current] + 1
                side_len = max(side_len, distances[connection])
                queue.append(connection) # add to deque so we can have it as the next 'current'
    return distances, side_len


def main():
    """instructions are a graph
    corner: 2 connections
    side: 3
    interior: 4
    """
    instructions = [l.split("-") for l in read_input("./d06.txt")]
    graph = {x[0]: set(x[1].split(",")) for x in instructions}  # adjacency graph
    # connections are not directional, to have all connections we need to complete the graph
    for a, connections in list(graph.items()):
        for b in connections:
            graph.setdefault(a, set()).add(b)
            graph.setdefault(b, set()).add(a)
    # print(f"{graph}")
    corner_nodes = {
        key:value
        for key, value in graph.items()
        if len(value) == 2
    }
    # print(f"{corner_nodes}")
    dist = []
    side  = 0
    for x, _y  in list(corner_nodes.items()):
        d, side_len = bfs(graph, x)
        side = max(side, side_len)
        dist.append(d)
    # print(f"{dist}") # corner dictionaries, every node to its distance from that corner
    # to see the it better, we take everynode, and map its disntace to each corner
    print(f"{side}")
    for a in graph:
        dist_to_corners = [d[a] for d in dist]
        if all(d == side/2 for d in dist_to_corners):
            print(f"interior node - solution: {a}")
        # print(a, dist_to_corners)
    filtered = {
        key: value
        for key, value in graph.items()
        if key in ('1', '2', '3', '2026')
    }
    print(f"{filtered }")

if __name__ == "__main__":
    main()
