class Queue{
    constructor(){
        this.queue=[]
    }
    isEmpty(){
        return this.queue.length===0
    }
    enqueue(value){
        this.queue.push(value)
    }
    dequeue(){
        if(this.isEmpty()){
            console.log("Queue is empty")
            return
        }
        return this.queue.shift()
    }

    peek(){
        if(this.isEmpty()){
            console.log("Queue is empty")
            return
        }
        return this.queue[0]
    }

    print(){
        console.log(this.queue.join(" "))
    }
}

const queue=new Queue()
queue.enqueue(20)
queue.enqueue(96)
queue.enqueue(69)
queue.enqueue(46)
queue.enqueue(28)
queue.dequeue()
queue.print()
