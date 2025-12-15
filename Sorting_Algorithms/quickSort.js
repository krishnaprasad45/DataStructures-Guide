/**
## 5. Quick Sort

- Picks a pivot element and partitions the array into two halves — elements less than the pivot to left and greater than the pivot to right — 
  then sorts each half recursively.

**Advantages:**  
- Very fast for large datasets  
- In-place sorting (no extra memory for most implementations)  

**Disadvantages:**  
- Worst case occurs when pivot selection is poor  
- Not stable  

**Applications:**
- Used in operating systems for file system operations
- E-commerce product search
- Social media web applications

**Time Complexity:**  
| Best | Average | Worst |
|------|----------|-------|
| O(n log n) | O(n log n) | O(n²) |

**Space Complexity:** O(log n)
**/

const arr = [3, 5, 3, 2, 7, 9, 7, 0, 11, 4];

function quickSort(arr) {
  // Base case: if the array has 0 or 1 element, it's already sorted
  if (arr.length <= 1) return arr;

  const pivot = arr[0];
  const left = [];
  const right = [];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < pivot) left.push(arr[i]);
    else right.push(arr[i]); // includes equal values
  }
  // Recursively sort left and right subarrays, then combine them with the pivot
  return [...quickSort(left), pivot, ...quickSort(right)];
}

console.log(quickSort(arr));

// Output: [ 0, 2, 3, 3,  4, 5, 7, 7, 9, 11 ]
