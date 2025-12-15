/**  
## 4. Merge Sort

- Divides the array into small sub-arrays, sorts them, and then merges the sorted halves back together.

**Advantages:**  
- Very efficient for large datasets  
- Stable sort (maintains order of equal elements)  
- Suitable for Linked Lists

**Disadvantages:**  
- Uses extra space for merging  
- Slower for small datasets compared to simpler sorts  

**Applications:**
- Merge join in database
- Sorting large data sets

**Time Complexity:**  
| Best       | Average    | Worst      |
|------------|------------|------------|
| O(n log n) | O(n log n) | O(n log n) |

**Space Complexity:** O(n)

**/

const arr = [2, 5, 6, 9, 0, 22, 7, 9];

function merge(arr) {
  if (arr.length <= 1) return arr;

  let mid = Math.floor(arr.length / 2);
  let left = arr.slice(0, mid);
  let right = arr.slice(mid);

  return sort(merge(left), merge(right));
}

function sort(left, right) {
  let i = 0,
    j = 0,
    k = 0;
  newArray = [];

  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) newArray[k++] = left[i++];
    else newArray[k++] = right[j++];
  }

  while (i < left.length) newArray[k++] = left[i++];
  while (j < right.length) newArray[k++] = right[j++];

  return newArray;
}

console.log(merge(arr));

// Output: [ 0, 2, 5,  6, 7, 9, 9, 22 ]
