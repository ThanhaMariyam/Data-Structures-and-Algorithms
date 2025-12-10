class Node{
    constructor(data){
        this.data=data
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
        getSize(){
            return this.size
        }
        prepend(data){
            const node=new Node(data)
            if(this.isEmpty()){
            this.head=node
            }else{
                node.next=this.head
                this.head=node
            }
            this.size++
        }
        append(data){
            const node=new Node(data)
            if(this.isEmpty()){
                this.head=node
            }else{
                let curr=this.head
                while(curr.next){
                    curr=curr.next
                }
                curr.next=node
                this.size++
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

        findDup(){
         let seen=new Set()
         let dup=new Set()
         let curr=this.head
         while(curr){
            if(seen.has(curr.data)){
                dup.add(curr.data)
            }else{
                seen.add(curr.data)
            }
            curr=curr.next
         }
         return [...dup]
        }
    }

    
    const list=new Linkedlist()
    list.prepend(10)
    list.prepend(20)
    list.prepend(30)
    list.prepend(30)
    list.prepend(20)
    list.prepend(30)
    list.append(100)
    list.print()
    console.log(list.findDup())
     