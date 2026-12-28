/*Implementing Selection Sort
Given an array arr of size n, containing positive integers. You need to sort the elements of array using the Selection Sort algorithm.*/

function selectionSort(arr){
    let n=arr.length;
    for(let i=n-1;i>0;i--){
        let maxIndex=0;
        for(let j=1;j<=i;j++){
            if(arr[j]>arr[maxIndex]){
                maxIndex=j;
            }
        }
        [arr[i],arr[maxIndex]]=[arr[maxIndex],arr[i]];
    }
    return arr;
}

let arr=[11,25,12,32,20];
console.log(selectionSort(arr));