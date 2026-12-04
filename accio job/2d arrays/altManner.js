/*Alternate Manner Matrix Traversal
Given a 2D matrix mat of M rows and N columns , the task is to print the 2D matrix in an alternate manner.
Alternate manner denotes that the elements of the odd rows (first row, third row, etc) will be printed from left to right, and the elements of the even rows(second row, fourth row, etc.) will be printed from right to left.
For example, if M=3, then the first line will contain all the elements of the first row of the matrix from left to right. The second line will contain all the elements of the second row from right to left. The third line will contain all the elements of the third row from left to right.*/

function straight1(row) {
  let n = row.length;
  for (let j = 0; j < n; j++) {
    process.stdout.write(row[j]+" ");
  }
}
function reverse1(row) {
  let n = row.length;
  for (let j = n - 1; j >= 0; j--) {
    process.stdout.write(row[j]+" ");
  }
}

function altManner(matrix) {
  let n = matrix.length;
  for (let i = 0; i < n; i++) {
    if ((i + 1) % 2 !== 0) {
      straight1(matrix[i]);
    } else {
      reverse1(matrix[i]);
    }
  }
}

let matrix = [
  [1, 2, 3],
  [5, 6, 7],
  [4, 8, 9],
];

altManner(matrix);

// Time complexity-> O(nxm);
//space complexity-> O(1);
