/*You are given a matrix with N rows and M columns. You have to start iterating downwards on the first column and then continue spirally. Print an array containing the spiral of the matrix in the said manner.*/

function spiral2(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    let top=0;
    let bottom=n-1;
    let left=0;
    let right=m-1;
    while(top<=bottom && left<=right){
        //downwards
        for(let i=top;i<=bottom;i++){
            process.stdout.write(matrix[i][left]+" ");
        }
        left++;
        for(let j=left;j<=right;j++){
            process.stdout.write(matrix[bottom][j]+" ");
        }
        bottom--;
        if(left<=right){
            for(let i=bottom;i>=top;i--){
                process.stdout.write(matrix[i][right]+" ");
            }
        }
        right--;
        if(top<=bottom){
            for(let j=right;j>=left;j--){
                process.stdout.write(matrix[top][j]+" ")
            }
        }
        top++;
    }
}

let matrix=[
    [1,4,7],
    [2,5,8],
    [3,6,9]
]

spiral2(matrix);