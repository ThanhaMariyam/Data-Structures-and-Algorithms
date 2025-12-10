class HashTable{
    constructor(size){
        this.table=new Array(size)
        this.size=size
    }

    hash(key){
        let total=0
        for(let i=0;i<key.length;i++){
            total+=key.charCodeAt(i)
        }
        return total%this.size
    }

    set(key,value){
        let index=this.hash(key)
        let bucket=this.table[index]
        if(!bucket){
            this.table[index]=[[key,value]]
        }else{
            let existKey=bucket.find(items=>items[0]===key)
            if(existKey){
                existKey[1]=value
            }else{
                bucket.push([key,value])
            }
        }
    }

    get(key){
        let index=this.hash(key)
        let bucket=this.table[index]
        if(bucket){
            let existKey=bucket.find(item=>item[0]===key)
            if(existKey){
                return existKey[1]
            }
        }
        return undefined
    }
    remove(key){
        let index=this.hash(key)
        let bucket=this.table[index]
        if(bucket){
            let existKey=bucket.find(item=>item[0]===key)
            if(existKey){
                let removeIndex=bucket.indexOf(existKey)
                bucket.splice(removeIndex,1)
                return true
            }
        }
         console.log("key is not found")
         return false
    }
    
    display(){
        for(let i=0;i<this.table.length;i++){
            let bucket=this.table[i]
            if(bucket){
                console.log(i,this.table[i])
            }
        }
    }
}

const table=new HashTable(50)
table.set("name","thanha")
table.set("place","tirur")
table.set("age",24)
table.set("degree","btech")
table.display()
console.log(table.get("place"))
table.remove("place")
table.display()