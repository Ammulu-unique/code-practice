/*Count Numbers Greater Than 20 - JS
Write a program to find out the count of numbers greater than 20 that are present in the array. First take input of size (N) of the array from user followed by array elements. Then using a loop, find out the total number of integers present in the array that are greater than 20 and finally print that count.*/

function greaterNum(arr){
    let n=arr.length;
    let count=0;
    for(let i=0;i<n;i++){
        if(arr[i]>20){
            count++;
        }
    }
    return count;
}

let arr=[20,30,40];
console.log(greaterNum(arr));