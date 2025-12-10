class Node{
    constructor(value){
        this.value=value
        this.next=null
    }
}
class LinkedList{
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
    
    search(value){
        let i=0
        let curr=this.head
        while(curr){
            if(value===curr.value){
                return i
            }else{
                i++
                curr=curr.next
            }
        }
    }
    
    insert(value,index){
        if(index<0 || index>this.size)return
        const node=new Node(value)
        let prev=this.head
        for(let i=0;i<index-1;i++){
            prev=prev.next
        }
        node.next=prev.next
        prev.next=node
        this.size++
    }
    
    removeIndex(index){
        if(index<0 || index>this.size)return
        let rmvNode
        if(index===0){
            rmvNode=this.head
            this.head=this.head.next
        }else{
            let prev=this.head
            for(let i=0;i<index-1;i++){
                prev=prev.next
            }
            rmvNode=prev.next
            prev.next=rmvNode.next
        }
        this.size--
        
    }
    
    removeVal(value){
        let rmvNode
        if(value===this.head.value){
            rmvNode=this.head
            this.head=this.head.next
        }else{
           let prev=this.head
           while(prev.next && prev.next.value!==value){
               prev=prev.next
           }
           if(prev.next){
               rmvNode=prev.next
               prev.next=rmvNode.next
           }
        }
        this.size--
    }
    
    print(){
        let curr=this.head
        let res=""
        while(curr){
            res+=curr.value+' '
            curr=curr.next
        }
        console.log(res)
    }
    
    sorting(){
       if(!this.head || !this.head.next)return this.head
       let i=this.head
       let temp=null
       while(i){
           let j=this.head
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
    findDup(){
        let set=new Set()
        let dup=new Set()
        let curr=this.head
        while(curr){
            if(set.has(curr.value)){
                dup.add(curr.value)
            }else{
                set.add(curr.value)
            }
            curr=curr.next
        }
        return [...dup]
    }
    
    rmvDup(){
        let set=new Set()
        let curr=this.head
        let prev=null
        let rmvNode
       while(curr){
           if(set.has(curr.value)){
               prev.next=curr.next
               this.size--
           }else{
               set.add(curr.value)
               prev=curr
           }
           curr=curr.next
       }
    }
    reverse(){
        let curr=this.head
        let prev=null
        while(curr){
            let next=curr.next
            curr.next=prev
            prev=curr
            curr=next
        }
        this.head=prev
    }
    
    hasLoop(){
        let slow=this.head
        let fast=this.head
        while(fast && fast.next && fast.next.next){
            slow=slow.next
            fast=fast.next.next
            if(fast===slow){
                return true
            }
        }
        return false
    }
    
    midVal(){
        let slow=this.head
        let fast=this.head
        while(fast && fast.next && fast.next.next){
            slow=slow.next
            fast=fast.next.next
        }
        return slow.value
    }
    
    rmvMid(){
        if(!this.head)return null
        if(!this.head.next) {
            let val=this.head.value
            this.head=null
            this.size--
            return val
        }else{
            let slow=this.head
            let fast=this.head
            let prev=null
            while(fast && fast.next){
                prev=slow
                slow=slow.next
                fast=fast.next.next
            }
            let rmvNod=slow.value
            prev.next=slow.next
            this.size--
            return rmvNod
        }
        
    }
}

const ls=new LinkedList()
ls.prepend(20)
ls.prepend(90)
ls.append(80)
ls.append(20)
ls.insert(80,2)
// ls.removeIndex(0)
// ls.removeVal(30)
ls.sorting()
ls.print()
// console.log(ls.search(20))
console.log(ls.findDup())
ls.rmvDup()
ls.reverse()
ls.print()
console.log(ls.hasLoop())
console.log(ls.midVal())
console.log(ls.rmvMid())
ls.print()