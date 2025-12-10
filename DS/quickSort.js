let arr=[4,8,7,4,2,9,10]
function quickSort(arr,low=0,high=arr.length-1){
    if(low<high){
        let pivotIndex=partition(arr,low,high)
        let left=quickSort(arr,low,pivotIndex-1)
        let right=quickSort(arr,pivotIndex+1,high)
    }
    return arr
}

function partition(arr,low,high){
    let pivot=arr[high]
    let i=low-1
    for(let j=low;j<high;j++){
        if(arr[j]<pivot){
            i++
            [arr[i],arr[j]]=[arr[j],arr[i]]
        }
    }
    [arr[i+1],arr[high]]=[arr[high],arr[i+1]]
    return i+1
}

console.log(quickSort(arr))