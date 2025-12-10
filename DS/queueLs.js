class Node{
    constructor(data){
        this.data=data
        this.next=null
    }
}
class Queue{
    constructor(){
       this.front=null
       this.rear=null
       this.length=0
    }
    isEmpty(){
        return this.length===0
    }
    enqueue(data){
        const node=new Node(data)
        if(this.isEmpty()){
            this.rear=this.front=node
        }else{
         this.rear.next=node
        this.rear=node
        }
        this.length++
    }

    dequeue(){
        if(this.isEmpty()){
            console.log("queue is empty")
            return
        }else{
            let removeVal=this.front.data
            this.front=this.front.next
            if(!this.front){
                this.rear=null
            }
            this.length--
            return removeVal
        } 
    }
     peek(){
            if(this.isEmpty()){
                console.log("empty")
                return
            }else{
                return this.front.data
            }
        }

        print(){
            let curr=this.front
            let res=''
            while(curr){
                res+=curr.data+' '
                curr=curr.next
            }
            console.log(res)
        }
           
}

const queue=new Queue()
queue.enqueue(30)
queue.enqueue(50)
queue.enqueue(80)
queue.enqueue(20)
queue.enqueue(90)
queue.dequeue()
queue.print()
console.log(queue.peek())