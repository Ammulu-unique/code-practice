/*Minimum Distance Between Even Numbers
Write a program to find out the shortest distance between two even positive integers in an array arr and print the distance. If there is one or zero even positive integer in the array then return -1.

Note that if the index of one even positive integer is i and the index of another even positive integer is j then their distance will be |i-j|.*/

function evenDistance(arr){
    let n=arr.length;
    let min=Infinity;
    for(let i=0;i<n;i++){
        for(let j=i+1;j<n;j++){
            if(arr[i]>0 && arr[i]%2===0 && arr[j]>0 && arr[j]%2===0){
                let distance=Math.abs(i-j);
                min=Math.min(min,distance);
            }
        }
    }
    return min===Infinity ? -1:min;
}

let arr=[2,4,1,6,7];
console.log(evenDistance(arr));

//optimized version

function distance(arr){
    let n=arr.length;
    let prev=-1;
    let min=Infinity;
    for(let i=0;i<n;i++){
        if(arr[i]>0 && arr[i]%2==0){
            if(prev!==-1){
                let distance=i-prev;
                min=Math.min(min,distance);
            }
            prev=i;
        }
    }
    return min;
}

console.log(distance(arr));