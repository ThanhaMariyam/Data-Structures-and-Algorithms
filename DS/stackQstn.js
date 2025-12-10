class Stack{
    constructor(){
        this.stack=[]
    }
    isEmpty(){
        return this.stack.length===0
    }
    push(value){
        this.stack.push(value)
    }
    pop(){
        return this.stack.pop()
    }
    peek(){
        return this.stack[this.stack.length-1]
    }
    contains(value){
        return this.stack.includes(value)
    }
    print(){
        console.log(this.stack.join(" ")) 
    }
    second(){
        let largest=-Infinity
        let secLarge=-Infinity
        for(let i=0;i<this.stack.length;i++){
            let value=this.stack[i]
            if(value>largest){
                secLarge=largest
                largest=this.stack[i]
            }else if(value>secLarge && value!==largest){
                secLarge=this.stack[i]
            }
        }
        return secLarge
    }
    palindrome(){
        let temp=[]
        for(let i=this.stack.length-1;i>=0;i--){
            temp.push(this.stack[i])
        }
        for(let i=0;i<this.stack.length;i++){
            if(this.stack[i]!==temp[i]){
                return false
            }
        }
        return true
    }
    sorting(orgStack){
        let tempStack=new Stack()
        while(!orgStack.isEmpty()){
            let temp=orgStack.pop()
            while(!tempStack.isEmpty() && tempStack.peek()<temp){
                orgStack.push(tempStack.pop())
            }
            tempStack.push(temp)
        }
        while(!tempStack.isEmpty()){
            orgStack.push(tempStack.pop())
        }
        return orgStack
    }
}
const stack=new Stack()
stack.push(10)
stack.push(20)
stack.push(30)
stack.push(20)
stack.push(10)
stack.print()
console.log(stack.peek())
console.log(stack.contains(50))
console.log(stack.second())
console.log(stack.palindrome())
console.log(stack.sorting(stack))