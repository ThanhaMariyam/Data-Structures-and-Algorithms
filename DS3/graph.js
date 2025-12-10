// It's a 2D array of size V*V where V= no:of vertices.
// Store values irrespective of edges exist or not( 1 for exist and 0 for notexist).
// Time complexity for inserting & finding adjacent nodes=O(n).
// Additional values store externally.

// const adjacencyMatrix=[
//     [0,1,0],
//     [1,0,1],
//     [0,1,0]
// ]
// // console.log(adjacencyMatrix[0][1]);

// // Each vertex maps to a list of adjecent vertices.
// // A->B
// // B->A,C
// // C->B
// // Only need to store values for existing edges.
// // Time complexity for inserting & finding adjacent nodes=O(1).
// // Allows to store additional values like weight of the edge.
// // storage wise efficient.

// const adjecancyList={
//     'A':['B'],
//     'B':['A','C'],
//     'C':['B']
// }
// // console.log(adjecancyList['B'])

class Graph{
    constructor(){
        this.adjList={}
    }

    addVertex(vertex){
        if(!this.adjList[vertex]){
            this.adjList[vertex]=new Set()
        }
    }

    addEdge(v1,v2){
        if(!this.adjList[v1]){
            this.addVertex(v1)
        }
        if(!this.adjList[v2]){
            this.addVertex(v2)
        }
        this.adjList[v1].add(v2)
        this.adjList[v2].add(v1)
    }

    hasEdge(v1,v2){
        return(
            this.adjList[v1].has(v2) && this.adjList[v2].has(v1)
        )
    }

    removeEdge(v1,v2){
        this.adjList[v1].delete(v2)
        this.adjList[v2].delete(v1)
    }

    removeVertex(vertex){
        if(!this.adjList[vertex]){
            return
        }
        for(let adjVertex of this.adjList[vertex]){
            this.removeEdge(vertex,adjVertex)
        }
        delete this.adjList[vertex]
    }

    dfs(vertex,visited=new Set()){
        if(!this.adjList[vertex]){
            return
        }
        console.log(vertex)
        visited.add(vertex)
        for(let neighbour of this.adjList[vertex]){
            if(!visited.has(neighbour)){
                this.dfs(neighbour,visited)
            }
        }
    }

    bfs(vertex){
        if(!this.adjList[vertex]){
            return
        }
        let queue=[vertex]
        let visited=new Set()

        while(queue.length>0){
            let curr=queue.shift()

            if(!visited.has(curr)){
                console.log(curr);
                visited.add(curr)
            }
            for(let neighbour of this.adjList[curr]){
                if(!visited.has(neighbour)){
                    queue.push(neighbour)
                }
            }
        }
    }

    shortestPath(start,target){
        if(!this.adjList[start] || !this.adjList[target])return -1
        let visited=new Set()
        let queue=[[start,0]]
        while(queue.length>0){
            let [node,dist]=queue.shift()

            if(node===target)return dist

            if(!visited.has(node)){
                visited.add(node)
                for(let neighbor of this.adjList[node]){
                    if(!visited.has(neighbor))
                    queue.push([neighbor,dist+1])
                }
            }
        }
        return -1
    }

    hasUndirectedCycle(){
        let visited=new Set()
        const dfs=(node,parent)=>{
            visited.add(node)

            for(let neighbor of this.adjList[node]){
                if(!visited.has(neighbor)){
                    if(dfs(neighbor,node))return true
                }else if(neighbor!==parent){
                    return true
                }
            }
            return false
        }
        for(let vertex in this.adjList){
            if(!visited.has(vertex)){
                if(dfs(vertex,null))return true
            }
        }
        return false
    }

    countUndirectedCycles(){
        let visited=new Set()
        let cycleCount=0
        const dfs=(node,parent)=>{
            visited.add(node)
            for(let neighbor of this.adjList[node]){
                if(!visited.has(neighbor)){
                    dfs(neighbor,node)
                }else if(neighbor!==parent){
                    cycleCount++
            }
            }
        }

        for(let vertex in this.adjList){
            if(!visited.has(vertex)){
                dfs(vertex,null)
            }
        }
        return cycleCount/2
    }

    hasDirectedCycle(){
        let visited=new Set()
        let currPath=new Set()
        const dfs=(node)=>{
            visited.add(node)
            currPath.add(node)

            for(let neighbor of this.adjList[node]){
                if(!visited.has(neighbor)){
                    if(dfs(neighbor))return true
                }else if(currPath.has(neighbor)){
                    return true
                }
            }
            currPath.delete(node)
            return false
        }
        for(let vertex in this.adjList){
            if(!visited.has(vertex)){
                if(dfs(vertex))return true
            }
        }
        return false
    }

    countDirectedCycles(){
        let visited=new Set()
        let currPath=new Set()
        let cycleCount=0
        const dfs=(node)=>{
            visited.add(node)
            currPath.add(node)
            for(let neighbor of this.adjList[node]){
                if(!visited.has(neighbor)){
                    dfs(neighbor)
                }else if(currPath.has(neighbor)){
                    cycleCount++
                }
            }
            currPath.delete(node)
        }
        for(let vertex in this.adjList){
            if(!visited.has(vertex)){
                dfs(vertex)
            }
        }
        return cycleCount
    }

    display(){
        for(let vertex in this.adjList){
            console.log(vertex + "->" + [...this.adjList[vertex]])
        }
    }

    cloneGraph(vertex,visited=new Map()){
    if(!vertex)return null
    if(visited.has(vertex)){
        return visited.get(vertex)
    }
    let clone=new Node(vertex.value)
    visited.set(vertex,clone)

    for(let neighbour of vertex.neighbours){
        let cloneNeighbour=cloneGraph(neighbour,visited)
        clone.neighbours.push(cloneNeighbour)
    }
    return clone
}
}


const graph=new Graph()
graph.addVertex("A")
graph.addVertex("B")
graph.addVertex("C")
graph.addEdge('A','B')
graph.addEdge('B','C')
graph.display()
// console.log(graph.hasEdge('A','C'))
// // graph.removeEdge('A','B')
// // // graph.display()
// // graph.removeVertex('B')
// // graph.display()
// // graph.dfs("A")
// graph.bfs("A")
console.log(graph.shortestPath("A","B"))