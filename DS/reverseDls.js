class Node{
   constructor(data){
    this.data=data
    this.next=null
    this.prev=null
   }
}
class DoubleLs{
    constructor(){
        this.head=null
        this.tail=null
    }
    prepend(data){
        const node=new Node(data)
        if(!this.head){
            this.head=this.tail=node
            return
        }
        node.next=this.head
        this.head.prev=node
        this.head=node
    }
    append(data){
        const node=new Node(data)
        if(!this.head){
            this.head=this.tail=node
            return
        }
        this.tail.next=node
        node.prev=this.tail
        this.tail=node
    }
    
    print(){
        let curr=this.head
        let res=''
        while(curr){
            res+=curr.data+' '
            curr=curr.next
        }
        console.log(res)
    }
    reverse(){
        let curr=this.tail
        let res=''
        while(curr){
            res+=curr.data+' '
            curr=curr.prev
        }
        console.log(res)

    }
}
const double=new DoubleLs()
double.prepend(10)
double.prepend(20)
double.append(5)
double.print()
double.reverse()
double.print()



