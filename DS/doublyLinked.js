class Node{
    constructor(data){
        this.data=data
        this.next=null
        this.prev=null
    }
}
class DoublyLinked{
    constructor(){
        this.head=null
        this.tail=null
    }   
    prepend(data){
        const node=new Node(data)
        if(!this.head){
            this.head=this.tail=node
        }
        node.next=this.head
        this.head.prev=node
        this.head=node
    }
    append(data){
        const node=new Node(data)
        if(!this.head){
            this.head=this.tail=node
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
}
const double=new DoublyLinked()
double.prepend(10)
double.prepend(20)
double.prepend(30)
double.append(5)
double.print()