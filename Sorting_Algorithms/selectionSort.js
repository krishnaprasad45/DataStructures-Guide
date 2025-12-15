/**  

## 3. Selection Sort

- Repeatedly finds the smallest (or largest) element from the unsorted part and places it at the beginning.

**Advantages:**  
- Simple implementation  
- Performs well on small lists 
- It is easy to modify to sort in ascending or descending order. 

**Disadvantages:**  
- Inefficient for large datasets  
- Always runs in O(n²) time regardless of input 
- Poor cache performance
- It doest not take advantage of already sorted or parially sorted. 

**Time Complexity:**  
| Best | Average  | Worst |
|------|----------|-------|
| O(n²) | O(n²)   | O(n²) |

**Space Complexity:** O(1)

**/



const arr = [2, 5, 20, 9, 87, 1];

function selectionSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    let min = i;

    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[min]) {
        min = j;
      }
    }

    let temp = arr[i];
    arr[i] = arr[min];

    arr[min] = temp;
  }
  return arr;
}

console.log(selectionSort(arr));

// output:[ 1, 2, 5, 9, 20, 87 ]

