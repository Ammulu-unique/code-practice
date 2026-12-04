/*Spirally traversing a matrix
Given a matrix of size r*c, where r is number of rows and c is number of columns. Traverse the matrix in spiral form.*/

function spiral(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    let top=0;
    let bottom=n-1;
    let left=0;
    let right=m-1;
    while(top<=bottom && left<=right){
        //upper
        for(let j=left;j<=right;j++){
            process.stdout.write(matrix[top][j]+" ");
        }
        top++;
        //right
        for(let i=top;i<=bottom;i++){
            process.stdout.write(matrix[i][right]+" ");
        }
        right--;
        if(top<=bottom){
            for(let j=right;j>=left;j--){
                process.stdout.write(matrix[bottom][j]+" ");
            }
            bottom--;
        }
        if(left<=right){
            for(let i=bottom;i>=top;i--){
                process.stdout.write(matrix[i][left]+" ");
            }
            left++;
        }
    }
}

let matrix=[
    [1,2,3],
    [4,5,6],
    [7,8,9]
]

spiral(matrix);