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
        let steps=0
        while(this.table[index]!==undefined && this.table[index].key!==key && this.table[index].key!=="Deleted"){
            index=(index+1)%this.size
            steps++
            if(steps===this.size){
                console.log("hashtable is full")
                return
            }
        }
        this.table[index]={key,value}
    }

    get(key){
        let index=this.hash(key)
        let steps=0
        while(this.table[index]!==undefined){
            if(this.table[index].key===key){
                return this.table[index].value
            }
            index=(index+1)%this.size
            steps++
            if(steps===this.size)break
        }
        return undefined
    }

    remove(key){
        let index=this.hash(key)
        let steps=0
        while(this.table[index]!==undefined){
            if(this.table[index].key===key){
                this.table[index]={key:"Deleted"}
                return true
            }
            index=(index+1)%this.size
            steps++
            if(steps===this.size)break
        }
        console.log("key not found")
        return false
    }
    display(){
        for(let i=0;i<this.size;i++){
            const item=this.table[i]
            if(item && item.key!=="Deleted"){
                console.log(`${i}=>[${item.key},${item.value}]`)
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

