/*Sum of 2D Array Elements
You are given a 2D array A of order N * M.

Your task is to find out the sum of elements of the 2D array.*/

function sum(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    let sum=0;
    for(let i=0;i<n;i++){
        for(let j=0;j<m;j++){
            sum+=matrix[i][j];
        }
    }
    return sum;
}

let matrix=[
    [1,2,3],
    [1,2,3]
]

console.log(sum(matrix));