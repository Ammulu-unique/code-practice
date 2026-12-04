/*Special Matrix
A square matrix is called special matrix if all the non-diagonal elements of the matrix are zero and the diagonal elements are non-zero.

You are given a square matrix with N rows and columns. You have to check whether the given matrix is special or not. If the given matrix is special, true will be printed, else false.*/

function specialMatrix(matrix){
    let n=matrix.length;
    for(let i=0;i<n;i++){
        for(let j=0;j<n;j++){
            if(i===j || j===n-i-1){
                if(matrix[i][j]===0){
                    return false;
                }
            }else{
                if(matrix[i][j]!==0){
                    return false;
                }
            }
        }
    }
    return true;
}

let matrix=[
    [1,0,3],
    [0,5,0],
    [7,0,9]
]
console.log(specialMatrix(matrix));

//Time complexity=> O(n^2);
//space complexity=> O(1);
