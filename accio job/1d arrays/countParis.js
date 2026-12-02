/*Count Pairs with Difference K
Given an array of N integers, count the total pairs of integers that have a difference of K.*/

function countPairs(arr,k){
    let n=arr.length;
    let count=0;
    for(let i=0;i<n;i++){
        for(let j=i+1;j<n;j++){
            let diff=Math.abs(arr[i]-arr[j]);
            if(diff===k){
                count++;
            }
        }
    }
    return count;
}

let arr=[1,5,3,4,2];
console.log(countPairs(arr,2));

//optimized approach

function countPairs1(arr,k){
    let n=arr.length;
    let set=new Set();
    let count=0;
    for(let i=0;i<n;i++){
        if(set.has(arr[i]-k)){
            count++;
        }

        if(set.has(arr[i]+k)){
            count++;
        }

        set.add(arr[i]);
    }
    return count;
}

console.log(countPairs1(arr,2));