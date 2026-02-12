# Data Structures & Algorithms — Class Plan (Lesson 4)

> **Today’s flow (2 sections):**
>
> 1. **BST operations** (insert, display, min, max)
> 2. **Graphs intro + Dijkstra** (concept → pseudocode → JS blocks)

---

## Section 1 — Binary Search Tree (BST)

### What is a BST?

A **Binary Search Tree** is a binary tree where:

* **Left subtree** values are **smaller** than the current node
* **Right subtree** values are **greater than or equal** to the current node

This property makes it fast to **search**, and easy to find **min** and **max**.

---

## BST Code (No classes — just independent functions)

### 1) Create a Node

```js
function createNode(value) {
  return {
    value: value,
    left: null,
    right: null
  };
}
```

---

### 2) Insert (Recursive)

> Key idea: **insert returns the updated subtree** so links stay connected.

```js
function insert(root, value) {
  if (root === null) {
    return createNode(value);
  }

  if (value < root.value) {
    root.left = insert(root.left, value);
  } else {
    root.right = insert(root.right, value);
  }

  return root;
}
```

---

### 3) Display (In-order)

> In-order traversal prints values in **sorted order**.

```js
function display(root) {
  if (root === null) return;

  display(root.left);
  console.log(root.value);
  display(root.right);
}
```

---

### 4) Find Min

> The **minimum** value is the **left-most** node.

```js
function findMin(root) {
  if (root === null) return null;
  if (root.left === null) return root.value;
  return findMin(root.left);
}
```

---

### 5) Find Max

> The **maximum** value is the **right-most** node.

```js
function findMax(root) {
  if (root === null) return null;
  if (root.right === null) return root.value;
  return findMax(root.right);
}
```

---

### Quick Demo Usage

```js
let root = null;

root = insert(root, 10);
root = insert(root, 5);
root = insert(root, 15);
root = insert(root, 3);
root = insert(root, 7);
root = insert(root, 20);

console.log("In-order display:");
display(root);

console.log("Min:", findMin(root));
console.log("Max:", findMax(root));
```

---

## Section 2 — Graphs + Dijkstra’s Algorithm

### Graphs: the big idea

A **graph** is a set of:

* **Vertices (nodes)**
* **Edges (connections)**

![Graphs](https://www.simplilearn.com/ice9/free_resources_article_thumb/Graph%20Data%20Structure%20-%20Soni/what-is-graphs-in-data-structure.png)

Graphs can have:

* **weights** (cost / distance) on edges

![Weighted Graphs](https://ucarecdn.com/a67cb888-aa0c-424b-8c7f-847e38dd5691/)

---

## Graph Representation (Adjacency List)

We’ll store a graph in an object.

### Unweighted example

```js
const graph = {
  A: ["B", "C"],
  B: ["A", "D"],
  C: ["A"],
  D: ["B"]
};
```

### Weighted example (what Dijkstra needs)

Each neighbor includes a **node** and a **weight**.

```js
const weightedGraph = {
  A: [{ node: "B", weight: 4 }, { node: "C", weight: 2 }],
  B: [{ node: "A", weight: 4 }, { node: "D", weight: 5 }],
  C: [{ node: "A", weight: 2 }, { node: "D", weight: 8 }, { node: "E", weight: 10 }],
  D: [{ node: "B", weight: 5 }, { node: "C", weight: 8 }, { node: "E", weight: 2 }],
  E: [{ node: "C", weight: 10 }, { node: "D", weight: 2 }]
};
```

---

## Dijkstra — What problem does it solve?

**Goal:** find the **shortest path cost** from a start node to every other node (or to a target).

**Important rule:** Dijkstra assumes **no negative weights**.

---

## Dijkstra Pseudocode (given)

```txt
function Dijkstra(graph, source):

    for each vertex v:
        distance[v] ← INFINITY
        previous[v] ← UNDEFINED
        add v to unvisited

    distance[source] ← 0

    while unvisited is not empty:

        current ← vertex in unvisited
                  with smallest distance[current]

        remove current from unvisited

        for each neighbor of current:

            newDistance ←
                distance[current] + distance(current, neighbor)

            if newDistance < distance[neighbor]:
                distance[neighbor] ← newDistance
                previous[neighbor] ← current

    return distance[], previous[]
```

---

# Dijkstra in JavaScript — Build It in Blocks

## Block 1 — Helper: Initialize distance, previous, unvisited

```js
function initDijkstra(graph, source) {
  const distance = {};
  const previous = {};
  const unvisited = [];

  for (const v in graph) {
    distance[v] = Infinity;
    previous[v] = undefined;
    unvisited.push(v);
  }

  distance[source] = 0;

  return { distance, previous, unvisited };
}
```

---

## Block 2 — Helper: pick the unvisited node with smallest distance

```js
function getClosestUnvisited(unvisited, distance) {
  let closest = unvisited[0];

  for (let i = 1; i < unvisited.length; i++) {
    const node = unvisited[i];
    if (distance[node] < distance[closest]) {
      closest = node;
    }
  }

  return closest;
}
```

---

## Block 3 — Helper: relax edges from current node

> “Relax” just means: **try improving the neighbor’s best known distance**.

```js
function relaxNeighbors(graph, current, distance, previous) {
  const neighbors = graph[current];

  for (const edge of neighbors) {
    const neighbor = edge.node;
    const weight = edge.weight;

    const newDistance = distance[current] + weight;

    if (newDistance < distance[neighbor]) {
      distance[neighbor] = newDistance;
      previous[neighbor] = current;
    }
  }
}
```

---

## Block 4 — Dijkstra (main function)

```js
function dijkstra(graph, source) {
  const { distance, previous, unvisited } = initDijkstra(graph, source);

  while (unvisited.length > 0) {

    // 1) pick the closest unvisited node
    const current = getClosestUnvisited(unvisited, distance);

    // 2) remove it from unvisited
    const idx = unvisited.indexOf(current);
    unvisited.splice(idx, 1);

    // 3) update neighbors
    relaxNeighbors(graph, current, distance, previous);
  }

  return { distance, previous };
}
```

---

## Block 5 — Optional: build the path to a target (from previous)

```js
function buildPath(previous, target) {
  const path = [];
  let current = target;

  while (current !== undefined) {
    path.push(current);
    current = previous[current];
  }

  path.reverse();
  return path;
}
```

---

## Block 6 — Test It

```js
const result = dijkstra(weightedGraph, "A");
console.log(result.distance);
console.log(result.previous);

console.log("Path A → E:", buildPath(result.previous, "E"));
```

---

## Instructor Notes (Pencils up / down)

* **Pencils up:** Draw a small weighted graph and simulate 2–3 iterations
* **Pencils down:** Code the same steps using the blocks above
* Emphasize:

  * `distance` is your “best known cost so far” table
  * `previous` is how you reconstruct the path
  * “closest unvisited” is the core Dijkstra idea

---

# 📝 Practice Assignment (Addon)

## Part A — BST Extension

Using your BST from class, implement the following:

### 1️⃣ Search

```js
function search(root, value) {
  // return true if value exists
  // return false otherwise
}
```

Requirements:

* Must use recursion
* Must use BST property (do not traverse the entire tree blindly)

---

### 2️⃣ Count Total Nodes

```js
function countNodes(root) {
  // return total number of nodes in the tree
}
```

Hint:

```js
return 1 + countNodes(root.left) + countNodes(root.right);
```

---

## Part B — Dijkstra Extension

### 1️⃣ Complete buildPath (if not fully done)

```js
function buildPath(previous, target) {
  // return array of nodes from source to target
}
```

---

### 2️⃣ Print Shortest Path Clearly

After running:

```js
const result = dijkstra(weightedGraph, "A");
```

Print output like:

```
Shortest distance from A to E: 12
Path: A → C → D → E
```


