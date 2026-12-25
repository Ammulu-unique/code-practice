/*Square Matrix Multiplication
Given two square Matrices A and B each of N rows and N columns, you need to multiply the two matrices. Return the product matrix.*/

function matrixMultiplication(mata,matb){
    let n=mata.length;
    let result=[];
    for(let i=0;i<n;i++){
        let row=[];
        for(let j=0;j<n;j++){
            let sum=0;
            for(let k=0;k<n;k++){
                sum+=mata[i][k]*matb[k][j];
            }
            row.push(sum);
        }
        result.push(row);
    }
    return result;
}

let mata=[
    [1,1],
    [2,2]
]

let matb=[
    [1,1],
    [2,2]
]

console.log(matrixMultiplication(mata,matb));