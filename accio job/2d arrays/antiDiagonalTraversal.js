// Give a N * N square matrix, return all the elements of its anti-diagonals from top to bottom.

function antiDiagonalTraversal(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    //upper part
    for(let j=m-1;j>=0;j--){
        let row=0;
        let col=j;
        while(row<n && col<n){
            process.stdout.write(matrix[row][col]+" ");
            row++;
            col++;
        }
    }
    //lower part
    for(let i=1;i<n;i++){
        let row=i;
        let col=0;
        while(row<n && col<n){
            process.stdout.write(matrix[row][col]+" ");
            row++;
            col++;
        }
    }
}

let matrix=[
    [1,2,3],
    [4,5,6],
    [7,8,9]
]
antiDiagonalTraversal(matrix)