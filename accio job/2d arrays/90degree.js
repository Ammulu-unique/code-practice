/*Matrix 90 Degree Rotation
You are given a n x n 2-D matrix representing an image. Your task is to rotate the image by 90 degrees in the clockwise direction.*/

function rotate(matrix){
    let n=matrix.length;
    let m=matrix[0].length;
    for(let i=0;i<n;i++){
        for(let j=i+1;j<m;j++){
            [matrix[i][j],matrix[j][i]]=[matrix[j][i],matrix[i][j]];
        }
    }
    for(let i=0;i<n;i++){
        matrix[i].reverse();
    }
    return matrix;
}

let matrix=[
    [7,2,3],
    [2,3,4],
    [5,6,1]
]

console.log(rotate(matrix));