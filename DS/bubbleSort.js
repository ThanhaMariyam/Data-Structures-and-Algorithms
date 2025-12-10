let arr=[2,6,4,3,8]
function bubbleSort(arr){
    for(let i=0;i<arr.length-1;i++){
        let swapped=false
        for(let j=0;j<arr.length-i-1;j++){
            if(arr[j]>arr[j+1]){
                [arr[j],arr[j+1]]=[arr[j+1],arr[j]]
                swapped=true
            }
        }
        if(!swapped)break
    }
    return arr
}

console.log(bubbleSort(arr))