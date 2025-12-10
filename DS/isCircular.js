class Node{
    constructor(data){
    this.data=data
    this.next=null
    }
}
class Circular{
    constructor(){
    this.head=null
    }
    append(data){
        const node=new Node(data)
        if(!this.head){
            node.next=this.head
            this.head=node
            return
        }
        let curr=this.head
        while(curr.next!==this.head){
        curr=curr.next
        }
        curr.next=node
        node.next=this.head
    }
    prepend(data){
        const node=new Node(data)
        if(!this.head){
            this.head=node
            node.next=this.head
            return
        }
        let curr=this.head
        while(curr.next!==this.head){
            curr=curr.next
        }
        curr.next=node
        node.next=this.head
        this.head=node
    }
    print(){
        let curr=this.head
        let res=''
        do{
            res+=curr.data+' '
            curr=curr.next

        }while(curr!==this.head)
        console.log(res)
    }

    hasLoop(){
        let slow=this.head
        let fast=this.head
        while(fast && fast.next.next){
            slow=slow.next
            fast=fast.next.next
            if(fast===slow){
                return true
            }
        }
        return false
    }

}

const circular=new Circular()
circular.prepend(10)
circular.prepend(20)
circular.prepend(30)
circular.append(5)
circular.print()
console.log(circular.hasLoop())