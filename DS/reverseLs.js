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
    insert(value,index){
        if(index<0 || index>this.size){
            return
        }
        if(index===0){
            this.prepend(value)
        }else{
            const node=new Node(value)
            let prev=this.head
            for(let i=0;i<index-1;i++){
                prev=prev.next
            }
            node.next=prev.next
            prev.next=node
        }
        this.size++
    }
    removeNode(index){
        if(index<0 || index>this.size){
            return 
        }
        let removedNode
        if(index===0){
            removedNode=this.head
            this.head=this.head.next
        }else{
            let prev=this.head
            for(let i=0;i<index-1;i++){
                
                prev=prev.next
            }
            removedNode=prev.next
            prev.next=removedNode.next
        }
        this.size--
        return removedNode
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
    remove(value){
        if(this.isEmpty()){
            console.log("list is empty.")
            return
        }
            let removeNode
            if(value===this.head.value){
                removeNode=this.head
                this.head=this.head.next
            }else{
                let prev=this.head
                while(prev.next && prev.next.value!==value){
                    prev=prev.next
                }
                if(prev.next){
                    removeNode=prev.next
                    prev.next=removeNode.next
                }
            }
            this.size--
            return removeNode
        
    }
    search(value){
        if(this.isEmpty()){
            console.log('list is empty')
        }
        let i=0
        let curr=this.head
        while(curr){
            if(curr.value===value){
                return i
            }
            else{
                curr=curr.next
                i++
            }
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
    sorting(){
        if(!this.head || !this.head.next){
            return this.head
        }
            let temp=null
            let i=this.head
            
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
    
    removeDup(){
        let curr=this.head
        let prev=null
        let set=new Set()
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
    

    
    
}

const ls=new LinkedList()
ls.prepend(40)
ls.prepend(46)
// ls.print()
ls.append(20)
ls.append(20)
ls.insert(40,2)
ls.insert(24,5)
// console.log(ls.removeNode(1))
// console.log(ls.remove(20))
// console.log(ls.search(10))
// ls.print()
// ls.reverse()
// ls.print()
ls.sorting()
ls.print()
console.log(ls.findDup())
ls.removeDup()
ls.print()
