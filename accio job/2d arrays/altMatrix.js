/*Alt Matrix Sum
You are given a chessboard of size N x N, where the top left square is black. Each square contains a value. Find the sum of the values of all black squares and all white squares.

Remember that in a chessboard, black and white squares are alternate.*/

function altSum(matrix){
    let n=matrix.length;
    let bsum=0;
    let wsum=0;
    for(let i=0;i<n;i++){
        for(let j=0;j<n;j++){
            if((i+j)%2===0){
                bsum+=matrix[i][j];
            }else{
                wsum+=matrix[i][j];
            }
        }
    }
    return bsum+" "+wsum;
}

let matrix=[
    [1,2,3],
    [4,5,6],
    [7,8,9]
]

console.log(altSum(matrix));