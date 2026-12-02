/*Sunrise View from Buildings
Given an array h representing heights of buildings. You have to count the buildings which will see the sunrise (Assume : Sun rise on the side of array starting point).*/

function sunRise(arr){
    let n=arr.length;
    let max=arr[0];
    let count=1;
    for(let i=1;i<n;i++){
        if(arr[i]>max){
            count++;
            max=arr[i];
        }
    }
    return count;
}

let arr=[5,7,4,8,2,9];
console.log(sunRise(arr));

//Time complexity-> O(N);
//space complexity-> O(1);
