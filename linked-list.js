class linkedList {
  constructor(head = null) {
    this.head = head;
  }

  append(value) {
    if (!this.head) {
      this.head = new Node(value);
      return;
    }

    let currNode = this._head;
    while (currNode.nextNode !== null) {
      currNode = currNode.nextNode;
    }
    currNode.nextNode = new Node(value);
  }

  prepend(value) {
    if (!this.head) {
      this.head = new Node(value);
      return;
    }

    const newNode = new Node(value);
    newNode.nextNode = this._head;
    this.head = newNode;
  }

  size() {
    let size = 0;
    let currNode = this._head;
    while (currNode) {
      size++;
      currNode = currNode.nextNode;
    }

    return size;
  }

  at(index) {
    let currIndex = 0;
    let currNode = this._head;
    while (currNode) {
      if (currIndex === index) return currNode.value;
      currIndex++;
      currNode = currNode.nextNode;
    }
  }

  pop() {
    if (!this.head) return;

    const headValue = this._head.value;
    this._head = this._head.nextNode;
    return headValue;
  }

  contains(value) {
    let currNode = this._head;
    while (currNode) {
      if (currNode.value === value) return true;
      currNode = currNode.nextNode;
    }
    return false;
  }

  findIndex(value) {
    let currNode = this._head;
    let currIndex = 0;
    while (currNode) {
      if (currNode.value === value) return currIndex;
      currNode = currNode.nextNode;
      currIndex++;
    }

    return -1;
  }

  insertAt(index, ...values) {
    if (!this.at(index)) throw RangeError;

    let currIndex = 0;
    let nodeBeforeIndex = this._head;
    let nodeAtIndex = this._head;

    while (currIndex !== index) {
      currIndex++;
      nodeBeforeIndex = nodeAtIndex;
      nodeAtIndex = nodeAtIndex.nextNode;
    }

    let currInsertNode = new Node(values[0]);
    if (index === 0) {
      this.head = currInsertNode;
    } else {
      nodeBeforeIndex.nextNode = currInsertNode;
    }
    for (let i = 1; i < values.length; i++) {
      currInsertNode.nextNode = new Node(values[i]);
      currInsertNode = currInsertNode.nextNode;
    }

    currInsertNode.nextNode = nodeAtIndex;

    return;
  }

  removeAt(index){
    if (!this.at(index))
      throw RangeError;

    if (index === 0){
      this._head = this._head.nextNode;
      return;
    }

    let currIndex = 1;
    let beforeNodeAtIndex = this._head;
    let nodeAtIndex = this._head.nextNode;
    while(currIndex !== index){
      currIndex++;
      beforeNodeAtIndex = beforeNodeAtIndex.nextNode;
      nodeAtIndex = nodeAtIndex.nextNode;
    }
    beforeNodeAtIndex.nextNode = nodeAtIndex.nextNode;
  }

  get head() {
    if (this._head === null) return;

    return this._head.value;
  }

  set head(value) {
    this._head = value;
  }

  get tail() {
    if (!this.head) return;

    let currNode = this._head;
    while (currNode.nextNode !== null) {
      currNode = currNode.nextNode;
    }

    return currNode.value;
  }

  toString() {
    if (!this.head) return ' ';

    let result = '';
    let currNode = this._head;
    while (currNode !== null) {
      result += `( ${currNode.value} ) -> `;
      currNode = currNode.nextNode;
    }
    result += 'null';
    return result;
  }
}

class Node {
  constructor(value = null, nextNode = null) {
    this.value = value;
    this.nextNode = nextNode;
  }
}

const list = new linkedList();
list.append('B');
list.append('C');
list.prepend('A');
console.log(list.toString());
list.insertAt(0, 'D', 'E', 'F', 'G');
console.log(list.toString());
list.removeAt(5);
console.log(list.toString());
