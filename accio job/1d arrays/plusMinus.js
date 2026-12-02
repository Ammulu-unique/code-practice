/* Plus Minus
Given an array arr of N integers, Calculate the ratios of its elements that are positive, negative, and zero to the array size N.

Print the decimal value of each fraction in a new line up to 6 decimal places.*/

function plusMinus(arr){
    let n=arr.length;
    let count1=0;
    let count2=0;
    let count3=0;
    for(let i=0;i<n;i++){
        if(arr[i]>0){
            count1++;
        }else if(arr[i]<0){
            count2++;
        }else{
            count3++;
        }
    }
    let positive=(count1/n).toFixed(6);
    let negative=(count2/n).toFixed(6);
    let zero=(count3/n).toFixed(6);
    return positive+" "+negative+" "+zero;
}

let arr=[-4,3,-9,-5,4,1];
console.log(plusMinus(arr));