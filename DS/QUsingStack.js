class Queue{
    constructor(){
        this.s1=[]
        this.s2=[]
    }

    enqueue(element){
        this.s1.push(element)
    }

    dequeue(){
        if(this.s2.length===0){
            while(this.s1.length>0){
                this.s2.push(this.s1.pop())
            }
        }
        return this.s2.pop()
    }

    front(){
        if(this.s2.length===0){
            while(this.s1.length>0){
                this.s2.push(this.s1.pop())
            }
        }
        return this.s2[this.s2.length-1]
    }
    isEmpty(){
        return this.s1.length===0 && this.s2.length===0
    }

    print(){
        let result=[]
        for(let i=this.s2.length-1;i>=0;i--){
            result.push(this.s2[i])
        }
        for(let i=0;i<this.s1.length;i++){
            result.push(this.s1[i])
        }
        console.log(result.join(" "))
    }
}

const queue=new Queue()
queue.enqueue(10)
queue.enqueue(40)
queue.enqueue(50)
queue.enqueue(60)
queue.dequeue()
queue.print()
