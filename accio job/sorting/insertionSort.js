// Insertion Sort Algorithm

function insertion(arr){
    let n=arr.length;
    for(let i=1;i<n;i++){
        let prev=i-1;
        let curr=arr[i];
        while(prev>=0 && arr[prev]>curr){
            arr[prev+1]=arr[prev];
            prev--;
        }
        arr[prev+1]=curr;
    }
    return arr;
}

let arr=[1,4,3,6];
console.log(insertion(arr));