// Write a program to count the elements in an array which are greater than 35.

function greater(arr){
    let n=arr.length;
    let count=0;
    for(let i=0;i<n;i++){
        if(arr[i]>35){
            count++;
        }
    }
    return count;
}

let arr=[11,23,45,66];
console.log(greater(arr));