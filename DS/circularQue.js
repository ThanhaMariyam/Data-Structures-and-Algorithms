class Circular{
    constructor(size){
        this.queue=new Array(size)
        this.size=size
        this.length=0
        this.front=-1
        this.rear=-1
    }

    isFull(){
        return this.size===this.length
    }
    isEmpty(){
       return this.length===0
    }

    enqueue(element){
        if(!this.isFull()){
            this.rear=(this.rear+1)%this.size
            this.queue[this.rear]=element
            this.length++
            if(this.front===-1){
                this.front=this.rear
            }
        } 
    }

    dequeue(){
        if(this.isEmpty()){
            console.log("queue is empty")
            return
        }
        let item=this.queue[this.front]
        this.queue[this.front]=null
        this.front=(this.front+1)%this.size
        this.length--
        if(this.isEmpty()){
            this.front=-1
            this.rear=-1
        }
        return item
    }

    peek(){
        if(!this.isEmpty()){
            return this.queue[this.front]
        }
        return null
    }

    print(){
        if(this.isEmpty()){
            console.log("queue is empty")
            return
        }else{
           let i=this.front
           let count=0
           let res=''
           while(count<this.length){
            res+=this.queue[i]+' '
            i=(i+1)%this.size
            count++
           }
           console.log(res)
        }
    }
}

const queue=new Circular(5)
queue.enqueue(30)
queue.enqueue(50)
queue.enqueue(20)
queue.enqueue(70)
queue.enqueue(90)
queue.dequeue()
queue.enqueue(10)
queue.print()
