/*Index of the target element after sorting
You are given an array arr of length n. Your task is to return the index of the given target element after sorting the given array arr. Assume that the array contains only unique elements.*/

function sortIndex(arr,key){
    let n=arr.length;
    //sorting array using selection sort
    for(let i=n-1;i>0;i--){
        let max=0;
        for(let j=1;j<=i;j++){
            if(arr[j]>arr[max]){
                max=j;
            }
        }
        [arr[i],arr[max]]=[arr[max],arr[i]];
    }
    //find key
    let result=-1;
    for(let i=0;i<n;i++){
        if(arr[i]===key){
            result=i;
        }
    }
    return result;
}

let arr=[2,1,4];
console.log(sortIndex(arr,2));