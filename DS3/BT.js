class Node{
    constructor(data){
        this.data=data
        this.left=null
        this.right=null
    }
}

class BinaryTree{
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
            return
        }
        let queue=[this.root]
        while(queue.length>0){
            let curr=queue.shift()
            if(!curr.left){
                curr.left=node
                return
            }else{
                queue.push(curr.left)
            }
            if(!curr.right){
                curr.right=node
                return
            }else{
                queue.push(curr.right)
            }
        }
    }

    update(oldVal,newVal){
        if(!this.root)return 
        let queue=[this.root]
        while(queue.length>0){
            let curr=queue.shift()
            if(curr.data===oldVal){
                curr.data=newVal
                return
            }
            if(curr.left)queue.push(curr.left)
                if(curr.right)queue.push(curr.right)
        }
    }

    search(value){
            if(!this.root)return false
            let queue=[this.root]
            while(queue.length>0){
                let curr=queue.shift()
                if(curr.data===value){
                    return true
                }
                if(curr.left)queue.push(curr.left)
                if(curr.right)queue.push(curr.right)
            }
            return false
        } 

    bfs(){
        if(this.isEmpty()){
            return
        }
        let queue=[this.root]
            while(queue.length>0){
                let curr=queue.shift()
                console.log(curr.data)
                if(curr.left)queue.push(curr.left)
                    if(curr.right)queue.push(curr.right)
            }   
    }

    postOrder(root){
        if(!root){
            return
        }
        this.postOrder(root.left)
        this.postOrder(root.right)
        console.log(root.data)
    }

    preOrder(root){
        if(!root){
            return
        }
        console.log(root.data)
        this.preOrder(root.left)
        this.preOrder(root.right)
    }

    inOrder(root){
        if(!root)return
        this.inOrder(root.left)
        console.log(root.data)
        this.inOrder(root.right)
    }

    delete(data){
            if(!this.root)return
            let target=null
            let last=null
            let parentMap=new Map()
            let queue=[this.root]
            while(queue.length>0){
                let curr=queue.shift()
                if(curr.data===data){
                    target=curr
                }
                if(curr.left){
                    parentMap.set(curr.left,curr)
                    queue.push(curr.left)
                }
                if(curr.right){
                    parentMap.set(curr.right,curr)
                    queue.push(curr.right)
                }
                last=curr
            }
            if(!target)return
            if(last===this.root){
                this.root=null
                return
            }
            target.data=last.data
            let parent=parentMap.get(last)
            if(parent){
                if(parent.left===last)parent.left=null
                else if(parent.right===last)parent.right=null

            }
        }
        
        removeDup(){
            if(!this.root)return
            let map=new Map()
            let queue=[this.root]
            while(queue.length>0){
                let curr=queue.shift()
                if(map.has(curr.data)){
                    map.set(curr.data,map.get(curr.data)+1)
                }else{
                    map.set(curr.data,1)
                }
                if(curr.left)queue.push(curr.left)
                if(curr.right)queue.push(curr.right)
            }
            for(let [val,count] of map.entries()){
                if(count>1){
                    while(this.search(val)){
                        this.delete(val)
                    }
                }
            }
            
        }

    height(root){
        if(!root)return 0
        return Math.max(this.height(root.left),this.height(root.right))+1
    }
    heightByValue(root,value){
        if(!root)return -1
        if(root.data===value){
            return this.height(root)
        }
        let leftHeight=this.heightByValue(root.left,value)
        if(leftHeight!==-1)return leftHeight
        let rightHeight=this.heightByValue(root.right,value)
        return rightHeight
    }

    findDepth(root,target,depth=0){
        if(!root)return -1
        if(root.data===target)return depth
        let left=this.findDepth(root.left,target,depth+1)
        if(left!==-1)return left
        let right=this.findDepth(root.right,target,depth+1)
        return right
    }

    identical(tree1,tree2){
        if(!tree1 && !tree2)return true
        if(!tree1 || !tree2)return false
        return (
            tree1.data===tree2.data && 
            this.identical(tree1.left,tree2.left) && 
            this.identical(tree1.right,tree2.right)
         )

    }

    leafNodes(root){
        if(!root)return
        if(!root.left && !root.right){
            console.log(root.data)
        return
        }
        this.leafNodes(root.left)
        this.leafNodes(root.right)
    }

    LCA(root,n1,n2){
        if(!root)return null
        if(root.data===n1 || root.data===n2)return root
        let left=this.LCA(root.left,n1,n2)
        let right=this.LCA(root.right,n1,n2)
        if(left && right)return root
        return left?left:right
    }

    isBalanced(root){
        if(!root)return true
        let lh=this.height(root.left)
        let rh=this.height(root.right)
        if(Math.abs(lh-rh)>1)return false
        return this.isBalanced(root.left) && this.isBalanced(root.right)
    }

    subTree(tree,sub){
        if(!tree)return false
        if(!sub)return true
        if(this.identical(tree,sub))return true
        return this.subTree(tree.left,sub) || this.subTree(tree.right,sub)
    }

}

const bt=new BinaryTree()
bt.insert(10)
bt.insert(3)
bt.insert(40)
bt.insert(15)
bt.insert(5)
bt.insert(9)
bt.insert(9)
bt.insert(15)
// bt.root=new Node(10)
// bt.root.left=new Node(5)
// bt.root.left.left=new Node(4)
// console.log(bt.isBalanced(bt.root));

// console.log(bt.LCA(bt.root,15,5))
// bt.leafNodes(bt.root)
bt.bfs()
// bt.update(15,6)
// bt.inOrder(bt.root)
// bt.preOrder(bt.root)
// bt.postOrder(bt.root)
// console.log(bt.height(bt.root))
// console.log(bt.heightByValue(bt.root,5));
// console.log(bt.findDepth(bt.root,40))

// const tree1=new BinaryTree()
// tree1.insert(5)
// tree1.insert(4)
// tree1.insert(10)
// tree1.insert(2)
// const tree2=new BinaryTree()
// tree2.insert(5)
// tree2.insert(4)
// tree2.insert(20)
// tree2.insert(2)

// console.log(tree1.identical(tree1.root,tree2.root))



