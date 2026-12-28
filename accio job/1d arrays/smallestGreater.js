/*Find Smallest Greater Elements
Given an array arr of size n. You are required to find Smallest greater elements for all elements in arr. If there is no such element for some element in arr then put its smallest greater element as -10000000.*/

function smallestGreater(arr){
    let n=arr.length;
    let arrOriginal=[...arr];
    for(let i=0;i<n-1;i++){
        let swap=false;
        for(let j=0;j<n-i-1;j++){
            if(arr[j]>arr[j+1]){
                [arr[j],arr[j+1]]=[arr[j+1],arr[j]];
                swap=true;
            }
        }
        if(!swap){
            break;
        }
    }
    let map=new Map();
    let nextGreater=-10000000;
    for(let i=n-1;i>=0;i--){
        if(i===n-1||arr[i]!==arr[i+1]){
            map.set(arr[i],nextGreater);
            nextGreater=arr[i];
        }
    }

    return arrOriginal.map(num=>(map.get(num)));

}

let arr=[13,6,17,12];
console.log(smallestGreater(arr));