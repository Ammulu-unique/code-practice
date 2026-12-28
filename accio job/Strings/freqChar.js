/*Maximum Frequency Character
Given a string s containing lowercase alphabets, return the character with the highest occurrence in s.

If there are multiple such characters, then return the lexicographically smallest one of them.*/

function freq(str){
    let n=str.length;
    let arr=new Array(26).fill(0);
    for(let i=0;i<n;i++){
        let index=str.charCodeAt(i)-'a'.charCodeAt(0); //Character to ASCII/Unicode code → charCodeAt()
        arr[index]++;
    }
    let max=arr[0];
    for(let i=0;i<arr.length;i++){
        if(arr[i]>max){
            max=arr[i];
            index=i;
        }
    }

    for(let i=0;i<arr.length;i++){
        if(arr[i]===max){
            return String.fromCharCode(i+97); //Code to character → String.fromCharCode()
        }
    }
}

let str="aabc";
console.log(freq(str));