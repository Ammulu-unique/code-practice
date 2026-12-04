// Given an m*n matrix, print the boundary traversal of the matrix in clockwise order.

function boundary(matrix) {
  let n = matrix.length;
  let m = matrix[0].length;
  let top = 0;
  let bottom = n - 1;
  let left = 0;
  let right = m - 1;
    //upper
    for (let j = left; j <= right; j++) {
      process.stdout.write(matrix[top][j]+" ");
    }
    top++;
    //right
    for (let i = top; i <= bottom; i++) {
      process.stdout.write(matrix[i][right]+" ");
    }
    right--;
    //bottom
    if (top <= bottom) {
      for (let j = right; j >= left; j--) {
        process.stdout.write(matrix[bottom][j]+" ");
      }
      bottom--;
    }
    //left
    if (left <= right) {
      for (let i = bottom; i >= top; i--) {
        process.stdout.write(matrix[i][left]+" ");
      }
      left++;
    }
}

let matrix = [
  [5, 4, 6, 3],
  [1, 4, 3, 5],
  [5, 1, 9, 6],
];

boundary(matrix);
