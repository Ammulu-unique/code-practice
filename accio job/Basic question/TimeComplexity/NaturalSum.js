/*Natural Sum
Write a program to calculate the sum of first N natural numbers.*/

function naturalSum(n){
    let sum=0;
    for(let i=1;i<=n;i++){
        sum+=i;
    }
    return sum;
}

console.log(naturalSum(5));