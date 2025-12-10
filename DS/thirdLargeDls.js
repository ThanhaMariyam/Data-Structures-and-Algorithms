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
        else{
           this.head.prev=node
           node.next=this.head
           this.head=node
        }
    }
    append(data){
        const node=new Node(data)
        if(!this.head){
            this.head=this.tail=node
        }
        else{
            this.tail.next=node
            node.prev=this.tail
            this.tail=node
        }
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
     thirdLarge(){
     let first=-Infinity
     let second=-Infinity
     let third=-Infinity
     
     let curr=this.head
     while(curr){
        if(curr.data>first){
            third=second
            second=first
            first=curr.data
        }else if(curr.data>second && curr.data!==first){
            third=second
            second=curr.data
        }else if(curr.data>third && curr.data!==first && curr.data!==second){
            third=curr.data
        }
        curr=curr.next
     }
     return third
    }
}
const double=new DoublyLinked()
double.prepend(10)
double.prepend(40)
double.prepend(30)
double.prepend(60)
double.prepend(20)
double.append(100)
double.print()
double.reverse()
console.log(double.thirdLarge())