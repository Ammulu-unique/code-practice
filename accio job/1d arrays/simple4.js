// Index of Element
// You are given an integer array Arr of size N and a number X. You need to print all the indexes of the given X in the array, else print -1.

// Note : You have to give output in 1-based indexing.

function index(arr,x){
    let result="";
    for(let i=0;i<arr.length;i++){
        if(arr[i]===x){
            result+=(i+1)+" ";
        }
    }
    if(result){
        return result;
    }else{
        return -1;
    }
}

let arr=[1,2,1,1,3];
console.log(index(arr,1));