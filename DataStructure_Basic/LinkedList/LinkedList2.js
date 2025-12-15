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
  // Function to reverse the Linked List
  reverseList() {
    let prev = null;
    let current = this.head;
    let next = null;

    while (current) {
      next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }

    this.tail = this.head;
    this.head = prev;
  }
  // Function to find the middle node in the Linked List
  findMiddle() {
    let fast = this.head;
    let slow = this.head;

    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
    }
    return slow.value;
  }
  // Function to find wheather there is a loop (circle) in the Linked List
  hasLoop() {
    let slow = this.head;
    let fast = this.head;

    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;

      if (slow == fast) return true;
    }
  }

  // Function to find from where the  the loop formed in the Linked List

  hasLoopAt() {
    let slow = this.head;
    let fast = this.head;

    // Step 1: Detect if loop exists
    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;

      if (slow === fast) {
        // Step 2: Find the start of the loop
        fast = this.head; // move fast back to head
        while (fast !== slow) {
          fast = fast.next;
          slow = slow.next;
        }
        console.log("Loop starts at node:", slow.value);
        return true;
      }
    }

    return false; // no loop
  }
}

const list = new SinglyLinkedList();
list.push(10);
list.push(20);
list.push(30);
list.push(40);
list.push(50);
list.push(60);
list.push(70);
list.push(80);
list.tail.next = list.head.next;
// list.display();

// list.reverse();

// list.reverseList()
// console.log(list.findMiddle())
console.log(list.hasLoop());
console.log(list.hasLoopAt());
