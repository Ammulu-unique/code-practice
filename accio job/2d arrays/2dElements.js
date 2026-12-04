// Print 2D Array Elements
// You are given 2D Array arr of size N x M, print the elements of it.

function print(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    for(let i=0;i<n;i++){
        for(let j=0;j<m;j++){
            process.stdout.write(matrix[i][j]+" ");
        }
        console.log();
    }
}

let matrix=[
    [1,2,3],
    [4,5,6],
    [7,8,9]
]

print(matrix);