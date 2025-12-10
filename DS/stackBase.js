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

    secondLarge(){
        let firstLarge=-Infinity
        let second=-Infinity
        for(let i=0;i<this.stack.length;i++){
            let value=this.stack[i]
            if(value>firstLarge){
                second=firstLarge
                firstLarge=this.stack[i]
            }else if(value>second && value!==firstLarge){
                second=this.stack[i]
            }
        }
        return second
    }
}
const stack=new Stack()
stack.push(10)
stack.push(40)
stack.push(50)
stack.push(70)
stack.print()
console.log(stack.secondLarge())
console.log(stack.peek())
console.log(stack.contains(10))
