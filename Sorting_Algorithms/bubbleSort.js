/**  
## 1. Bubble Sort
 
-Repeatedly swaps adjacent elements if they are in the wrong order.

**Advantages:**  
- Easy to implement  

**Disadvantages:**  
- Very slow for large datasets  
- Not efficient, because it requires multiple passes through the data.

**Applications:**
- If the array is almost sorted or array have small number of elements then we can use bubble sort.

**Time Complexity:**  
| Best | Average  | Worst |
|------|----------|-------|
| O(n) | O(n²)    | O(n²) |

**Space Complexity:** O(1)

**/

const arr = [3, 7, 9, 12, 4, 5, 66];

function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }

  return arr;
}

console.log(bubbleSort(arr));

// output : [ 3,  4,  5, 7, 9, 12, 66 ]
