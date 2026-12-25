/*Good Strings
You are given a set 'S' of distinct characters. You are also given an array 'A' of 'N' strings.

A String in array 'A' is called good if all the characters of the string is present in the set 'S'.

You have to find how many strings in the array 'A' are good.*/

function goodString(str,arr){
    let set=new Set();
    let count=0;
    for(let i=0;i<str.length;i++){
        set.add(str.charAt(i));
    }
    for(let i=0;i<arr.length;i++){
        let str1=arr[i];
        let goodString=true;
        for(let j=0;j<str1.length;j++){
            if(!set.has(str1[j])){
                goodString=false;
                break;
            }
        }
        if(goodString){
            count++;
        }
    }
    return count;
}

let str="abc";
let arr=["ab","abc","abd","abb"];
console.log(goodString(str,arr));