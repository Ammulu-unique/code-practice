// Given a 2-D matrix A with N rows and M columns. Print the matrix in column-major order.

function colWise(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    for(let j=0;j<m;j++){
        for(let i=0;i<n;i++){
            console.log(matrix[i][j]);
        }
    }
}

function rowWise(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    for(let i=0;i<n;i++){
        for(let j=0;j<m;j++){
            console.log(matrix[i][j]);
        }
    }
}

let matrix=[
    [1,2,3],
    [4,5,6],
    [7,8,9]
]
colWise(matrix);
rowWise(matrix);