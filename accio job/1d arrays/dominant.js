/*You are given an integer array nums of size n where the largest integer is unique.
Your task is to determine whether the largest element in the array is at least
twice as much as every other number in the array. 
If it is, print the index of the largest element, 
or print -1 otherwise.*/

function dom(arr){
    let large=arr[0];
    let index=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]>large){
            large=arr[i];
            index=i;
        }
    }
    for(let i=0;i<arr.length;i++){
        if(i===index){
            continue;
        }
        if(arr[i]*2<=large){
            continue;
        }else{
            return -1;
        }
    }
    return index;
}

let arr=[3,6,1,0];
console.log(dom(arr)); 

//Time complexity-> O(N)(two traversals)
//Space complexity-> O(1)(constant extra space)

