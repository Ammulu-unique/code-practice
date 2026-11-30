/*Comparing Array Sums
Write a program to find out the difference between sum of all the elements in two arrays arr1 and arr2.
If sum of all elements in arr1 is larger then, the output should be First array is larger,
if sum of all elements in arr2 is larger then, the output should be Second array is larger,
otherwise the output should be Both are equal.*/

function sumArray(arr1,arr2){
    let sum1=0;
    let sum2=0;
    for(let i=0;i<arr1.length;i++){
        sum1+=arr1[i];
    }
    for(let i=0;i<arr2.length;i++){
        sum2+=arr2[i];
    }
    if(sum1>sum2){
        return "array1 is larger";
    }else if(sum2>sum1){
        return "array2 is larger";
    }else{
        return "Both are equal";
    }
}

let arr1=[1,2,3,4];
let arr2=[1,2,3,4,5];
console.log(sumArray(arr1,arr2));