class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  push(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
  }

  display() {
    let current = this.head;
    let list = "";
    while (current) {
      list += current.value + (current.next ? " → " : "");
      current = current.next;
    }
    console.log(list);
  }
}

const list1 = new SinglyLinkedList();
const list2 = new SinglyLinkedList();
list1.push(10);
list1.push(20);
list1.push(30);
list1.push(40);
list2.push(50);
list2.push(60);
list2.push(70);
list2.push(80);

list1.display();
list2.display();

function mergeTwoSortedLists(list1, list2) {
  let l1 = list1.head;
  let l2 = list2.head;

  const dummy = new Node(0); // helper node
  let current = dummy;

  while (l1 && l2) {
    if (l1.value < l2.value) {
      current.next = l1;
      l1 = l1.next;
    } else {
      current.next = l2;
      l2 = l2.next;
    }
    current = current.next;
  }
  console.log(dummy);

  // Attach remaining nodes
  if (l1) current.next = l1;
  if (l2) current.next = l2;

  const mergedList = new SinglyLinkedList();
  mergedList.head = dummy.next;

  // set correct tail and length
  let temp = mergedList.head;
  while (temp && temp.next) {
    temp = temp.next;
  }
  mergedList.tail = temp;
  return mergedList;
}

const mergedList = mergeTwoSortedLists(list1, list2);

mergedList.display();

// Output:

// 10 → 20 → 30 → 40   => list 1
// 50 → 60 → 70 → 80   => list 2

// 10 → 20 → 30 → 40 → 50 → 60 → 70 → 80 => After merge
