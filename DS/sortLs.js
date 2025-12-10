class Node{
    constructor(value){
        this.value=value
        this.next=null
    }
}
class Linkedlist{
    constructor(){
        this.head=null
        this.size=0
    }
     isEmpty(){
        return this.size===0
    }
    prepend(value){
        const node=new Node(value)
        if(this.isEmpty()){
            this.head=node
        }else{
            node.next=this.head
            this.head=node
        }
        this.size++
    }
    append(value){
        const node=new Node(value)
            if(this.isEmpty()){
                this.head=node
            }else{
                let curr=this.head
                while(curr.next){
                    curr=curr.next
                }
                curr.next=node
            }
            this.size++
    }
    print(){
        let curr=this.head
        let res=''
        while(curr){
            res+=curr.value+' '
            curr=curr.next
        }
        console.log(res)
    }
    sorting(){
        if(!this.head || !this.head.next){
            return
        }
        let swapped
        do{
            swapped=false
            let curr=this.head
            while(curr.next){
                if(curr.value>curr.next.value){
                    let temp=curr.value
                    curr.value=curr.next.value
                    curr.next.value=temp
                    swapped=true
                }
                curr=curr.next
            }
        }while(swapped)
    }
}   
const list=new Linkedlist()
list.prepend(10)
list.prepend(40)
list.prepend(60)
list.prepend(20)
list.print()
list.sorting()
list.print()
