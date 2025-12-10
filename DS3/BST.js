class Node{
    constructor(data){
        this.data=data
        this.left=null
        this.right=null
    }
}

class BinarySearchTree{
    constructor(){
        this.root=null
    }

    isEmpty(){
       return this.root===null
    }
    insert(data){
        const node=new Node(data)
        if(this.isEmpty()){
            this.root=node
        }else{
            this.insertVal(this.root,node)
        }
        
    }
    insertVal(root,node){
        if(node.data<root.data){
            if(root.left===null){
                root.left=node
            }else{
                this.insertVal(root.left,node)
            }
        }else{
            if(root.right===null){
                root.right=node
            }else{
                this.insertVal(root.right,node)
            }
        }
    }

    search(root,value){
        if(!root){
            return false
        }else{
            if(root.data===value){
                return true
            }else if(value<root.data){
                return this.search(root.left,value)
            }else{
                return this.search(root.right,value)
            }
        }
    }

    update(oldVal,newVal){
        if(!this.search(this.root,oldVal)){
            console.log(`${oldVal} is not found in tree`)
            return
        }
        this.delete(oldVal)
        this.insert(newVal)
    }
    preOrder(root){
        if(root){
            console.log(root.data)
            this.preOrder(root.left)
            this.preOrder(root.right)
        }
    }
    inOrder(root){
        if(root){
            this.inOrder(root.left)
            console.log(root.data)
            this.inOrder(root.right)
        }
    }
    postOrder(root){
        if(root){
            this.postOrder(root.left)
            this.postOrder(root.right)
            console.log(root.data)
        }
    }

    bfs(){
        const queue=[]
        queue.push(this.root)
        while(queue.length){
            let curr=queue.shift()
                console.log(curr.data)
                if(curr.left){
                    queue.push(curr.left)
                }
                if(curr.right){
                    queue.push(curr.right)
                }
        }
    }

    min(root){
        if(!root.left){
            return root.data
        }
        return this.min(root.left)
    }

    max(root){
        if(!root.right){
            return root.data
        }
        return this.max(root.right)
    }

    delete(value){
        this.root=this.deleteNode(this.root,value)
    }
    deleteNode(root,value){
        if(root===null){
            return null
        }else if(value<root.data){
            root.left=this.deleteNode(root.left,value)
        }else if(value>root.data){
            root.right=this.deleteNode(root.right,value)
        }else{
            if(!root.left && !root.right){
                return null
            }
            if(!root.left){
                return root.right
            }else if(!root.right){
                return root.left
            }
            root.data=this.min(root.right)
            root.right=this.deleteNode(root.right,root.data)
        }
        return root
    }

    isValidBST(){
        let prev=null
        let isValid=true
        function inorderCheck(root){
            if(!root || !isValid)return
            inorderCheck(root.left)
            if(prev!==null && prev>=root.data){
                isValid=false
                return
            }
            prev=root.data
            inorderCheck(root.right)
        }
        inorderCheck(this.root)
        return isValid
    }
    kthSmallest(k){
        let count=0
        let result=null
        function inorderTraverse(node){
            if(!node || result!==null)return
            inorderTraverse(node.left)
            count++
            if(count===k){
                result=node.data
                return
            }
            inorderTraverse(node.right)
        }
        inorderTraverse(this.root)
        return result
    }

    closestVal(target){
        let closest=this.root.data
        let curr=this.root
        while(curr){
            if(Math.abs(curr.data-target)< Math.abs(closest-target)){
                closest=curr.data
            }
            if(target<curr.data){
                curr=curr.left
            }else if(target>curr.data){
                curr=curr.right
            }else{ 
                return curr.data
            }
        }
        return closest
    }
    singleChildCount(root){
        if(!root)return 0
        let count=0
        if((!root.left && root.right) || (root.left && !root.right)){
            count=1
        }
        return (
            count+
            this.singleChildCount(root.left)+
            this.singleChildCount(root.right)
        )
    }
}

const bst=new BinarySearchTree()
bst.insert(20)
bst.insert(25)
bst.insert(12)
bst.insert(4)
bst.insert(29)
// bst.update(12,30)
// bst.bfs()
// bst.insert(22)
// bst.insert(15)
// console.log(bst.search(bst.root,10))
// console.log(bst.search(bst.root,15))
// console.log(bst.search(bst.root,5))
// console.log(bst.isEmpty())
// bst.preOrder(bst.root)
// bst.inOrder(bst.root)
// bst.postOrder(bst.root)
// console.log(bst.min(bst.root))
// console.log(bst.max(bst.root))
// bst.bfs()
// bst.delete(12)
// bst.bfs()
// bst.delete(15)
// bst.bfs()
// console.log(bst.kthSmallest(3))
// console.log(bst.singleChildCount(bst.root))