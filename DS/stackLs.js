class Node{
    constructor(data){
        this.data=data
        this.next=null
    }
}

class Stack{
    constructor(){
        this.top=null
        this.size=0
    }
    isEmpty(){
        return this.size===0
    }

   push(data){
    const node=new Node(data)
    node.next=this.top
    this.top=node
    this.size++
   }
   pop(){
    
    if(this.isEmpty()){
        console.log("stack underflow")
        return 
    }
    let popped=this.top.data
    this.top=this.top.next
    this.size--
    return popped
   }

   sorting(){
        let i=this.top
        let temp=null
        while(i){
            let j=this.top
            while(j.next){
                if(j.value>j.next.value){
                    temp=j.value
                    j.value=j.next.value
                    j.next.value=temp
                }
                j=j.next
            }
            i=i.next
        }
        
    }

    print(){
        let curr=this.top
        let res=''
        while(curr){
            res+=curr.data+' '
            curr=curr.next
        }
        console.log(res)
    }
    
}

const stack=new Stack()
stack.push(10)
stack.push(40)
stack.push(70)
stack.pop()
stack.print()