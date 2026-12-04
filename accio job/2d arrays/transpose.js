/*Transpose of Matrix
Write a program to find the transpose of a square matrix of size N*N. Transpose of a matrix is obtained by changing rows to columns and columns to rows.*/

function transpose(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    for(let i=0;i<n;i++){
        for(let j=i+1;j<m;j++){
            [matrix[i][j],matrix[j][i]]=[matrix[j][i],matrix[i][j]];
        }
    }
    return matrix;
}

let matrix=[
    [1,1,1],
    [2,2,2],
    [3,3,3]
]

console.log(transpose(matrix));