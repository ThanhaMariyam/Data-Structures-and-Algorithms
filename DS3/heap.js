class minHeap{
    constructor(){
        this.heap=[]
    }

    size(){
        return this.heap.length
    }
    peek(){
        return this.heap[0]
    }

    swap(i,j){
        [this.heap[i],this.heap[j]]=[this.heap[j],this.heap[i]]
    }

    insert(value){
        this.heap.push(value)
        this.heapifyUp()
    }

    heapifyUp(){
        let i=this.heap.length-1
        while(i>0){
        let parent=Math.floor((i-1)/2)
        if(this.heap[i]<this.heap[parent]){
            this.swap(i,parent)
            i=parent
        }else{
            break
        }
        
        }
    }

    remove(){
        if(this.heap.lenght===0)return null
        if(this.heap.length===1)return this.heap.pop()
            const min=this.heap[0]
        this.heap[0]=this.heap.pop()
        this.heapifyDown()
        return min
    }

    heapifyDown(){
        let i=0
        const n=this.heap.length
        while(true){
            let left=2*i+1
            let right=2*i+2
            let smallest=i
            if(left<n && this.heap[left]<this.heap[smallest]){
                smallest=left
            }
            if(right<n && this.heap[right]<this.heap[smallest]){
                smallest=right
            }
            if(smallest!==i){
                this.swap(i,smallest)
                i=smallest
            }else{
                break
            }
        }
    }

    build(arr){
        this.heap=arr.slice()
        for(let i=Math.floor((this.heap.length/2)-1);i>=0;i--){
            this.heapifyDownFrom(i)
        }
    }
    heapifyDownFrom(i){
        const n=this.heap.length
        while(true){
            let left=2*i+1
            let right=2*i+2
            let smallest=i
            if(left<n && this.heap[left]<this.heap[smallest]){
                smallest=left
            }
            if(right<n && this.heap[right]<this.heap[smallest]){
                smallest=right
            }
            if(smallest!==i){
                this.swap(i,smallest)
                i=smallest
            }else{
                break
            }
        }
    }

    kthLargest(arr,k){      
        for(let num of arr){
            heap.insert(num)
            if(heap.size()>k){
               heap.remove()
            }
        }
        return heap.peek()
    }

    topKLarge(arr,k){
        for(let num of arr){
            heap.insert(num)
            if(heap.size()>k){
                heap.remove()
            }
        }
        return heap.heap
    }

    topKFrequent(nums,k){
        let map=new Map()
        for(let num of nums){
            if(map.has(num)){
                map.set(num,map.get(num)+1)
            }else{
                map.set(num,1)
            }
        }
        let heap=[]
        for(let [num,freq] of map.entries()){
            heap.push([freq,num])
            heap.sort((a,b)=>a[0]-b[0])
            if(heap.length>k)heap.shift()
        }
        return heap.map(([freq,num])=>num)
    }

    print(){
        console.log(this.heap)
    }
}

const heap=new minHeap()
// console.log(heap.kthLargest([2,5,4,3,6,7],1))
// console.log(heap.topKLarge([2,5,8,6,3,4,7],3))
console.log(heap.topKFrequent([1,4,5,1,2,1,4,6],2))
// heap.insert(5)
// heap.insert(3)
// heap.insert(8)
// heap.insert(1)
// heap.print()
// heap.remove()
// heap.print()
// heap.build([6,3,7,1,4])
// heap.print()