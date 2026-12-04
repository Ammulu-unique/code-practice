/*Fill Rows in Boolean Matrix
You are given a matrix Mat of m rows and n columns. The matrix is boolean so the elements of the matrix can only be either 0 or 1.

Now, if any row of the matrix contains a 1, then you need to fill that whole row with 1. After doing the mentioned operation, you need to return the modified matrix.*/

function fill(row){
    let n=row.length;
    for(let i=0;i<n;i++){
        row[i]=1;
    }
}

function rowFill(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    for(let i=0;i<n;i++){
        for(let j=0;j<m;j++){
            if(matrix[i][j]===1){
                fill(matrix[i]);
            }
        }
    }
    return matrix;
}

let matrix=[
    [1,0,0],
    [0,0,0],
    [0,1,0]
]

console.log(rowFill(matrix));