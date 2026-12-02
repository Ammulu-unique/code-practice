/*Find Index of Largest Number in Array
Ruma has given an array arr to Sima such that it consists of n elements.

Ruma asks Sima to write a program to find out the index of the largest element in present in the array and print the index.

Your task is to help Sima by writing a program.

NOTE: Output should be in zero based indexing. If there are multiple occurences of the largest number, return the smallest index.*/

function index(arr){
    let n=arr.length;
    let max=arr[0];
    let index=-1;
    for(let i=0;i<n;i++){
        if(arr[i]>max){
            max=arr[i];
            index=i;
        }
    }
    return index;
}

let arr=[1,2,3,4];
console.log(index(arr));