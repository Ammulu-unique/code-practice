/*Given an array arr of size n, Write a program to find the below 3 values.

Sum of all the elements in the array.

Average of all the elements in the array (Give the floor value).

Maximum element in the array.*/

function sumAvgMax(arr){
    let n=arr.length;
    let sum=0;
    let max=arr[0];
    for(let i=0;i<arr.length;i++){
        if(arr[i]>max){
            max=arr[i];
        }
        sum+=arr[i];
    }
    let avg=Math.floor(sum/n);
    console.log(sum+" "+avg+" "+max);
}

let arr=[1,2,3,4];
sumAvgMax(arr);

//Time complexity->O(N);
//space complexity->O(1);