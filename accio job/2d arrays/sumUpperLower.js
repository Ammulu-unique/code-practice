/*Sum of upper and lower triangles
Given a square matrix of size n*n, print the sum of upper and lower triangular elements.

Upper Triangle consists of elements on the diagonal and above it.

Lower triangle consists of elements on the diagonal and below it.*/

function sum(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    let usum=0;
    let lsum=0;
    for(let i=0;i<n;i++){
        for(let j=0;j<m;j++){
            if(j>=i){
                usum+=matrix[i][j];
            }
        }
    }
    for(let i=0;i<n;i++){
        for(let j=0;j<n;j++){
            if(i>=j){
                lsum+=matrix[i][j];
            }
        }
    }
    return usum+" "+lsum;
}

let matrix=[
    [1,2,3],
    [4,5,6],
    [7,8,9]
]

console.log(sum(matrix));