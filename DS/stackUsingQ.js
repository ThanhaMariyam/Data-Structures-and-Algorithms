class Stack{
    constructor(){
        this.q1=[]
        this.q2=[]
    }

    push(element){
        while(this.q1.length!==0){
            this.q2.push(this.q1.shift())
        }
        this.q1.push(element)
        while(this.q2.length!==0){
            this.q1.push(this.q2.shift())
        }
    }

    pop(){
       return this.q1.shift()
    }

    isEmpty(){
        return this.q1.length===0
    }

    print(){
        let res=''
        for(let i=0;i<this.q1.length;i++){
            res+=this.q1[i]+' '
        }
        console.log(res)
    }
    
}

const stack=new Stack()
stack.push(30)
stack.push(24)
stack.push(89)
stack.pop()
stack.print()