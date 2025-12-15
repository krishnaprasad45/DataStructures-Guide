/**  
## 2. Insertion Sort

- Insertion sort works similer to the way you sort playing cards in your hands
- The array is virtually split into a sorted and unsorted part. values from the unsorted part are picked and placed at the correct position in
  the sorted part.

**Advantages:**  
- Simple to understand and implement  
- Efficient for small or nearly sorted arrays  

**Disadvantages:**  
- Inefficient for large datasets 
- Not optimal for all data types, insertion sort is best for integers and strings not for object and arrays

**Applications:**
- Sorting small list (Name list, Phone no's)
- Maintaining priority queues.
  (Priority queues are data strucutures that maintain a set of elements with priorities attached to them.
   Insertion sort can be used to maintain the order of elements in a priority queue when new elements are added)

**Time Complexity:**  
| Best | Average  | Worst |
|------|----------|-------|
| O(n) | O(n²)    | O(n²) |

**Space Complexity:** O(1)

**/

function insertionSort(arr) {
  const len = arr.length;

  for (let i = 1; i < len; i++) {
    let current = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = current;
  }
  return arr;
}

const arr = [1, 5, 0, 4, 9, 33, 7];
console.log(insertionSort(arr));

// output : [ 0, 1,  4, 5, 7, 9, 33 ]
