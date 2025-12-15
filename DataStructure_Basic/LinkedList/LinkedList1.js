class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class SingleLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }
  // Function to add node to the end of the list
  push(value) {
    const newNode = new Node(value);

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      this.length++;
      return;
    }
    this.tail.next = newNode;
    this.tail = newNode;
    this.length++;
    return;
  }
  // Function to add node to the begining of the list
  unshift(value) {
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      this.length++;
    }
    let current = this.head;
    newNode.next = current;
    this.head = newNode;
    this.length++;
  }
  // Function to display all the values in the node
  display() {
    let current = this.head;
    if (!current) return;

    while (current) {
      console.log(current.value);
      current = current.next;
    }
  }
  // Function to delete node from list
  deleteNode(value) {
    if (this.head.value === value) {
      this.head = this.head.next;
      return;
    }
    let current = this.head;

    while (current.next && current.next.value !== value) {
      current = current.next;
    }

    if (current.next) {
      // 10 -> 20 -> 30
      current.next = current.next.next;
      this.length--;
    }
  }
  // Function to count number of nodes in the list
  count() {
    return this.length;
  }
}

const list = new SingleLinkedList();

list.push(10);
list.push(20);
list.push(30);
list.push(40);
list.push(50);

// list.unshift(5)
// list.display()
// list.deleteNode(30)
// console.log(list.count())

list.unshift(5);
list.display();
