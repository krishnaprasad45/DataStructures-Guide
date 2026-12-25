# 📚 Data Structures Guide

Simple JavaScript examples of common data structures and sorting algorithms. Most sorting files also explain the advantages, disadvantages, and time and space complexity.

## Contents

| Topic | Files |
| --- | --- |
| **Linked lists** | [Basic operations](DataStructure_Basic/LinkedList/LinkedList1.js), [reverse a list](DataStructure_Basic/LinkedList/LinkedList2.js), [merge two lists](DataStructure_Basic/LinkedList/Merge2LinkedList.js) |
| **Graphs** | [Undirected graph with an adjacency list](DataStructure_Intermediate/Graph/graph1.js) |
| **Sorting** | [Bubble](Sorting_Algorithms/bubbleSort.js), [insertion](Sorting_Algorithms/insertionSort.js), [selection](Sorting_Algorithms/selectionSort.js), [merge](Sorting_Algorithms/mergeSort.js), [quick](Sorting_Algorithms/quickSort.js) |

## Sorting algorithms compared

| Algorithm | Best | Average | Worst | Space |
| --- | --- | --- | --- | --- |
| Bubble sort | O(n) | O(n²) | O(n²) | O(1) |
| Insertion sort | O(n) | O(n²) | O(n²) | O(1) |
| Selection sort | O(n²) | O(n²) | O(n²) | O(1) |
| Merge sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Quick sort | O(n log n) | O(n log n) | O(n²) | O(log n) |

Bubble sort reaches O(n) only when it stops early on a sorted list. Quick sort needs O(log n) space when it sorts in place.

## How to run an example

You need [Node.js](https://nodejs.org). There is nothing else to install.

```bash
git clone https://github.com/krishnaprasad45/DataStructures-Guide.git
cd DataStructures-Guide
node Sorting_Algorithms/quickSort.js
```

⭐ If this guide helps you, please give it a star.
