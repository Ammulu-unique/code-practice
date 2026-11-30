/*Sorted Insert Position
In JavaScript, write a function searchInsert(A, B) that takes a sorted array A of integers and a target 
integer B. The function should return the index if the target is found in the array. 
If the target is not found, the function should return the index where the target would be if it were inserted in order.
 Assume there are no duplicates in the array. The array A can contain up to 100,000 elements, and each element is an integer between 1 and 10^9. 
 The target B is an integer between 1 and 10^9*/

 function searchInsert(arr,k){
    let low=0;
    let high=arr.length-1;
    while(low<=high){
        let mid=Math.floor(low+(high-low)/2);
        if(arr[mid]===k){
            return mid;
        }else if(arr[mid]<k){
            low=mid+1;
        }else{
            high=mid-1;
        }
    }
    return low;
 }

 let arr=[1,2,3,5,6];
 console.log(searchInsert(arr,4));