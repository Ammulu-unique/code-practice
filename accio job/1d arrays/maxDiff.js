// Maximum difference between two elements in an Array
// Write a program to find out the maximum difference between any two element in an array.
// Note: if an element is arr[i] and another element is arr[j] then difference will be |arr[i]-arr[j]| .

function maxDiff(arr){
    let n=arr.length;
    let max=arr[0];
    let min=arr[0];
    for(let i=0;i<n;i++){
        if(arr[i]>max){
            max=arr[i];
        }
        if(arr[i]<min){
            min=arr[i];
        }
    }
    let maxDifference=max-min;
    return maxDifference;
}
let arr=[1,2,3,4];
console.log(maxDiff(arr));

//Time complexity: O(N);
//space complexity: O(1);