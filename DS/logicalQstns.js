// merge a string and array alternatively

let array=[1,2,3,4]
let string="thanha"
let merge=[]
let maxLen=Math.max(array.length,string.length)
for(let i=0;i<maxLen;i++){
    if(i<array.length)merge.push(array[i])
        if(i<string.length)merge.push(string[i])
}
console.log(merge)

// valid anagram

let s1="listen"
let s2="netlis"
let s3="hello"
function anagram(s1,s2){
    if(s1.length!==s2.length)return false
    let map=new Map()
    for(let char of s1){
        if(map.has(char)){
            map.set(char,map.get(char)+1)
        }else{
            map.set(char,1)
        }

    }

    for(let char of s2){
        if(!map.has(char)){
            return false
        }else{
            let value=map.get(char)
            if(value===1){
                map.delete(char)
            }else{
                map.set(char,map.get(char)-1)
            }
        }
    }
    return true
}
console.log(anagram(s1,s3))

// valid paranthesis
let s="{[()]}"
let p="[})]"
function validpara(s){
    let stack=[]
    for(let char of s){
        if(char==="{" || char==="[" || char==="("){
            stack.push(char)
        }else{
            if(stack.length===0)return false

            let next=stack.pop()
            if((char==="}" && next!=="{")|| (char===")" && next!=="(")||(char==="[" && next!=="]")){
                return false
            }
        }
    }
return stack.length===0
}

console.log(validpara(p))

//Two sum

let arr=[2,7,4,3,7]
let target=9
function twoSum(arr,target){
    let seen={}
    for(let i=0;i<arr.length;i++){
        let needed=target-arr[i]
        if(needed in seen){
          return  [seen[needed],i]
        }
        seen[arr[i]]=i
    }
    
}

console.log(twoSum(arr,target))