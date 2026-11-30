/* Consecutive Pair Sum
Karan has an array arr and an integer k. He wants to find out the number of consecutive pairs of array elements whose sum will be k.

Write a program to count the number of consecutive pairs.

Note that, if arr[5]={1,2,3,4,5} then consecutive pairs are (1,2),(2,3),(3,4),(4,5). */

function consecutivePairSum(arr,k){
    let n=arr.length;
    let count=0;
    for(let i=0;i<n-1;i++){
        if(arr[i]+arr[i+1]===k){
            count++;
        }
    }
    return count;
}

let arr=[1,2,3,4,5];
console.log(consecutivePairSum(arr,5));  

/* time complexity: O(n)->for one full traversal
space complexity:O(1)*/
