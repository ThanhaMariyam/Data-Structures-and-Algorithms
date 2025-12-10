class Node{
    constructor(){
        this.children={}
        this.isEnd=false
    }
}

class Trie{
    constructor(){
        this.root=new Node()
    }
    insert(word){
        let node=this.root
        for(let char of word){
            if(!node.children[char]){
                node.children[char]=new Node()
            }
                node=node.children[char]
        }
        node.isEnd=true
    }

    search(word){
        let node=this.root
        for(let char of word){
            if(!node.children[char]){
                return false
            }
                node=node.children[char]
            
        }
        return node.isEnd
    }

    startsWith(prefix){
        let node=this.root
        for(let char of prefix){
            if(!node.children[char]){
                return false
            }
                node=node.children[char]
            
        }
        return true
    }

    autoComplete(prefix){
        let node=this.root
        for(let char of prefix){
            if(!node.children[char])return []
            node=node.children[char]
        }
        let res=[]
        function dfs(currNode,path){
            if(currNode.isEnd){
                res.push(path)
            }
            for(let char in currNode.children){
                dfs(currNode.children[char],path+char)
            }
        }
        dfs(node,prefix)
        return res
    }

    longestPrefix(){
        let node=this.root
        let prefix=""
        while(node && !node.isEnd && Object.keys(node.children).length===1){
            let char=Object.keys(node.children)[0]
            prefix+=char
            node=node.children[char]
        }
        return prefix
    }
    deleteWord(word){
        function helper(node,word,index){
            if(index===word.length){
                if(!node.isEnd)return false
                node.isEnd=false
                return Object.keys(node.children).length===0
            }
            let char=word[index]
            let next=node.children[char]
            if(!next)return false
            let canDelete=helper(next,word,index+1)
            if(canDelete){
                delete node.children[char]
                return Object.keys(node.children).length===0 && !node.isEnd
            }
            return false
        }
        helper(this.root,word,0)
    }
}

const trie=new Trie()
trie.insert("cat")
trie.insert("car")
trie.insert("can")
trie.insert("caffe")
// console.log(trie.startsWith("ca"))
// console.log(trie.autoComplete("caf"))
// console.log(trie.longestPrefix())
trie.deleteWord("cat")
console.log(trie.search("cat"))