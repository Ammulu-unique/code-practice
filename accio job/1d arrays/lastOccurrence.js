/*Last occurrence in unsorted array
Given an unsorted integer array of size n. Find the last occurrence of a given key.

The key is always present in the array.*/

function lastOccurrence(arr,k){
    let n=arr.length;
    let index=-1;
    for(let i=n-1;i>=0;i--){
        if(arr[i]===k){
            index=i;
            break;
        }
    }
    return index;
}

let arr=[8,5,1,4,5,3,2];
console.log(lastOccurrence(arr,5));