class Circular{
    constructor(size){
        this.queue=new Array(size)
        this.size=size
        this.front=-1
        this.rear=-1
    }

    isFull(){
        return this.front===(this.rear+1)%this.size
    }
    isEmpty(){
        return this.front===-1
    }
    enqueue(element){
        if(this.isFull()){
            this.front=(this.front+1)%this.size
        }
        if(this.isEmpty()){
            this.front=0
        }
        this.rear=(this.rear+1)%this.size
        this.queue[this.rear]=element
    }
    dequeue(){
        if(this.isEmpty()){
            console.log("queue is empty")
            return
        }else{
            let item=this.queue[this.front]
            if(this.front===this.rear){
                this.front=-1
                this.rear=-1
            }else{
                this.front=(this.front+1)%this.size
            }
            return item
        }
    }

    print(){
        let curr=this.front
        let res=''
        while(true){
            res+=this.queue[curr]+' '
            if(curr===this.rear){
                break
            }
            else{
                curr=(curr+1)%this.size
            }
        }
        console.log(res)
    }
}

const queue=new Circular(5)
queue.enqueue(1)
queue.enqueue(2)
queue.enqueue(3)
queue.enqueue(4)
queue.enqueue(5)
queue.enqueue(6)
queue.enqueue(7)
queue.enqueue(8)
queue.enqueue(9)
queue.enqueue(10)
queue.print()