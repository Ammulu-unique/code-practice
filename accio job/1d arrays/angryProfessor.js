/* A professor has set a rule: if fewer than k students arrive on time for the class, then the class will be canceled. Based on the arrival times of each student, determine if the class gets canceled.

Input Format:
Two space-separated integers: n (the number of students) and k (the minimum number of students who should arrive on time to avoid class cancellation).
An array of n integers representing the students' arrival times. A non-positive value (<=0) means the student arrived on time, and a positive value (>0) means the student was late. */

function professor(arr){
    let n=arr.length;
    let count=0;
    for(let i=0;i<n;i++){
        if(arr[i]<=0){
            count++;
        }
    }
    if(count>=k){
        console.log("No");
    }else{
        console.log("Yes");
    }
}