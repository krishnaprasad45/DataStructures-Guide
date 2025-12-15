const arr = [4, 6, 3, 1, 0, 7];

function insertionSortRecursive(arr, n = arr.length) {

  if (n <= 1) return arr;

  let current = arr[n - 1];
  let j = n - 2;

  while (j >= 0 && arr[j] > current) {
    arr[j + 1] = arr[j];
    j--;
  }

  arr[j + 1] = current;

  return insertionSortRecursive(arr, n - 1);

}

console.log(insertionSortRecursive(arr));

// Output: [ 0, 3, 4, 6, 1, 7 ]