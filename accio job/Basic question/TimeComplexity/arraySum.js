/*Sum of Array
Write a program to find sum of all elements present in an array (arr[ ]). Take input of size of array (N) from user followed by the elements of array. After taking input, make variable sum and add all the elements of the array to the sum variable till you reach the last element of the array.*/

function arraySum(arr){
    let n=arr.length;
    let sum=0;
    for(let i=0;i<n;i++){
        sum+=arr[i];
    }
    return sum;
}

let arr=[1,2,3];
console.log(arraySum(arr));