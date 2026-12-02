/*Sum of Array Except Self
Given an array of n integers where n > 1, return an array output such that output[i] is equal to the sum of all the elements of nums except nums[i]. All integers in array are greater than 0.*/

function sum(arr){
    let result=[];
    for(let i=0;i<arr.length;i++){
        let index=i;
        let sum=0;
        for(let j=0;j<arr.length;j++){
            if(index===j){
                continue;
            }
            sum+=arr[j];
        }
        result.push(sum);
    }
    return result;
}

let arr=[1,2,3];
console.log(sum(arr));