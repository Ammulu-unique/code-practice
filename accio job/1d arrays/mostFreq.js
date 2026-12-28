/*Find Most Frequent Element
You are given an array arr of length n. Your task is to print the element which has maximum occurrences in the array. If two elements have the same occurrence then print the smaller element*/

function frequency(arr){
    let n=arr.length;
    let newArr=new Array(n+1).fill(0);
    for(let i=0;i<n;i++){
        newArr[arr[i]]++;
    }
    let max=newArr[0];
    let index=-1;
    for(let i=0;i<newArr.length;i++){
        if(newArr[i]>max){
            max=newArr[i];
            index=i;
        }
    }
    return index;
}

//frequency using map

function frequency1(arr){
    let map=new Map();
    for(let i=0;i<arr.length;i++){
        map.set(arr[i],(map.get(arr[i])||0)+1);
    }

    let max=0;
    let result=Infinity;
    for(let [key,value] of map){
        if(value>max || value===max && key<result){
            max=value;
            result=key;
        }
    }
    return result;
}

let arr=[7,7,6,4,8,7,3,1];
console.log(frequency(arr));
console.log(frequency1(arr));