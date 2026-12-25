/*Validating Toeplitz Matrix
Given an m x n matrix, return true if the matrix is Toeplitz. Otherwise, return false.

A matrix is Toeplitz if every diagonal from top-left to bottom-right has the same elements.*/

function valid(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    for(let i=0;i<n-1;i++){
        for(let j=0;j<m-1;j++){
            if(matrix[i][j]!==matrix[i+1][j+1]){
                return false;
            }
        }
    }
    return true;
}

let matrix=[
    [3,7,3],
    [5,3,7]
]

console.log(valid(matrix));