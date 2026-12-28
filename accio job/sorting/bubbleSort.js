/*Bubble Sort Problem
Number of swaps it took to sort the array using the above algorithm.

First element in the array after sorting the array.

Last element in the array after sorting the array.*/

function bubbleSort(arr){
    let count=0;
    let n=arr.length;
    for(let i=0;i<n-1;i++){
        let swap=false;
        for(let j=0;j<n-i-1;j++){
            if(arr[j]>arr[j+1]){
                [arr[j],arr[j+1]]=[arr[j+1],arr[j]];
                count++;
                swap=true;
            }
        }
        if(!swap){
            break;
        }
    }
    console.log(arr);
    console.log(count);
    console.log(arr[0]);
    console.log(arr[n-1]);
}

let arr=[5,3,7,9,1];
bubbleSort(arr);