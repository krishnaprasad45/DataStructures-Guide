class Graph {
  constructor(vetex){
    this.adjacencyList = {}
  }
  addVertex(vetex){
    
    if(!this.adjacencyList[vetex]){
      this.adjacencyList[vetex] = []
    }
  }
  addEdges(v1,v2){
    this.adjacencyList[v1].push(v2);
    this.adjacencyList[v2].push(v1);
  }
  removeEdges(v1,v2){
    
    this.adjacencyList[v1] = this.adjacencyList[v1].filter(v => v != v2 )
    this.adjacencyList[v2] = this.adjacencyList[v2].filter(v => v != v1 )
  }
  removeVetex(vertex){
    
    while(this.adjacencyList[vertex].length){
      const adjacent = this.adjacencyList[vertex].pop()
      this.removeEdges(vertex,adjacent)
    }
    delete this.adjacencyList[vertex]
  }
}

const graph1 = new Graph()
console.log("\n 1)-- Initial Stage without edges and vetex -- : \n\n",graph1);


graph1.addVertex('india');
graph1.addVertex('england');
graph1.addVertex('australia');
graph1.addVertex('america');

console.log("\n 2)--  Without edges only vetex -- : \n\n",graph1);


graph1.addEdges('india','america')
graph1.addEdges('india','england')
graph1.addEdges('australia','england')
console.log("\n 3)-- AFTER ADDING EDGE -- : \n\n",graph1);

graph1.removeEdges('india','england')
console.log("\n 4)-- AFTER REMOVING EDGE -- : \n\n",graph1);

graph1.removeVetex('india')
console.log("\n 5)-- AFTER REMOVING VERTEX -- : \n\n",graph1);




// Output:


//  1)-- Initial Stage without edges and vetex -- : 

//  Graph { adjacencyList: {} }

//  2)--  Without edges only vetex -- : 

//  Graph {
//   adjacencyList: { india: [], england: [], australia: [], america: [] }
// }

//  3)-- AFTER ADDING EDGE -- : 

//  Graph {
//   adjacencyList: {
//     india: [ 'america', 'england' ],
//     england: [ 'india', 'australia' ],
//     australia: [ 'england' ],
//     america: [ 'india' ]
//   }
// }

//  4)-- AFTER REMOVING EDGE -- : 

//  Graph {
//   adjacencyList: {
//     india: [ 'america' ],
//     england: [ 'australia' ],
//     australia: [ 'england' ],
//     america: [ 'india' ]
//   }
// }

//  5)-- AFTER REMOVING VERTEX -- : 

//  Graph {
//   adjacencyList: { england: [ 'australia' ], australia: [ 'england' ], america: [] }
// }