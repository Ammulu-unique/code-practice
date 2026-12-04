
/*
Diagonal Difference!
Given a square matrix of size N, calculate the absolute difference between the sums of its diagonals.
*/

function diagonal(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    let msum=0;
    let ssum=0;
    for(let i=0;i<n;i++){
        for(let j=0;j<m;j++){
            if(i===j){
                msum+=matrix[i][j];
            }
            if(j===n-i-1 && i!==j){
                ssum+=matrix[i][j];
            }
        }
    }
    let result=Math.abs(msum-ssum);
    return result;
}

let matrix=[
    [1,2,3],
    [4,5,6],
    [7,8,9]
]

console.log(diagonal(matrix));