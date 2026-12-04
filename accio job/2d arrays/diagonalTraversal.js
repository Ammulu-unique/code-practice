/*Diagonal Traversal of a Matrix
Give a N * N square matrix, return all the elements of its anti-diagonals from top to bottom.*/

function diagonalTraversal(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    for(let i=0;i<n;i++){
        for(let j=m-1;j>0;j--){
            if(j>i){
                process.stdout.write(matrix[i][j]+" ");
            }
        }
    }
    for(let i=0;i<n;i++){
        for(let j=0;j<m;j++){
            if(i===j){
                process.stdout.write(matrix[i][j]+" ");
            }
        }
    }
    for(let i=0;i<n;i++){
        for(let j=m-2;j>=0;j--){
            if(i>j){
                process.stdout.write(matrix[i][j]+" ");
            }
        }
    }

}

let matrix=[
    [1,2,3],
    [4,5,6],
    [7,8,9]
]

diagonalTraversal(matrix);