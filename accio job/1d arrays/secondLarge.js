// Given an unsorted array of size N with distinct elements. Find the 2nd largest element from the array without sorting the array.

//better solution

function slarge1(arr){
    let n=arr.length;
    let max=arr[0];
    for(let i=0;i<n;i++){
        if(arr[i]>max){
            max=arr[i];
        }
    }
    let smax=-1;
    for(let i=0;i<n;i++){
        if(arr[i]>smax && arr[i]!==max){
            smax=arr[i];
        }
    }
    return smax;
}

let arr=[1,2,3,4];
console.log(slarge1(arr)); 
//time complexity-> O(n)
//space complexity-> O(1);

//optimal solution

function slarge2(arr){
    let n=arr.length;
    let large=arr[0];
    let slarge=-1;
    for(let i=0;i<n;i++){
        if(arr[i]>large){
            slarge=large;
            large=arr[i]
        }else if(arr[i]<large && arr[i]>slarge){
            slarge=arr[i];
        }
    }
    return slarge;
}

console.log(slarge2(arr));

//time complexity-> O(n)
//space complexity-> O(1);