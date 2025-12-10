class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
    this.prev = null;
  }
}

class Queue {
  constructor() {
    this.front = null;
    this.rear = null;
  }
  isEmpty() {
    return this.front === null;
  }

  insertFront(data) {
    const node = new Node(data);
    if (this.isEmpty()) {
      this.front = this.rear = node;
    } else {
      node.next = this.front;
      this.front.prev = node;
      this.front = node;
    }
  }

  inserRear(data) {
    const node = new Node(data);
    if (this.isEmpty()) {
      this.rear = this.front = node;
    } else {
      node.prev = this.rear;
      this.rear.next = node;
      this.rear = node;
    }
  }

  deleteFront() {
    if (this.isEmpty()) {
      console.log("queue is empty");
      return;
    }
    let item = this.front.data;
    if (this.front === this.rear) {
      this.front = this.rear = null;
    } else {
      this.front = this.front.next;
      this.front.prev = null;
    }
    return item;
  }

  deleteRear() {
    if (this.isEmpty()) {
      console.log("queue is empty");
      return;
    }
    let item = this.rear.data;
    if (this.rear === this.front) {
      this.front = this.rear = null;
    } else {
      this.rear = this.rear.prev;
      this.rear.next = null;
    }
    return item;
  }
  getFront() {
    if (this.isEmpty()) {
      return null;
    }
    return this.front.data;
  }
  getRear() {
    if (this.isEmpty()) {
      return null;
    }
    return this.rear.data;
  }

  print() {
    let curr = this.front;
    let res = "";
    while (curr) {
      res += curr.data + " ";
      curr = curr.next;
    }
    console.log(res);
  }
}

const queue = new Queue();
queue.insertFront(10);
queue.insertFront(20);
queue.inserRear(30)
queue.inserRear(50)
queue.deleteFront()
queue.deleteRear()
queue.print();
console.log(queue.getFront())
console.log(queue.getRear())