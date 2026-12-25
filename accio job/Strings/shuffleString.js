/*Shuffle String
Given a string s and an integer array indices of the same length.

The string s will be shuffled such that the character at the ith position moves to indices[i] in the shuffled string.

Print the shuffled string.*/

function shuffleString(str,indices){
    let res=new Array(str.length).fill(0);
    for(let i=0;i<res.length;i++){
        res[indices[i]]=str[i];
    }
    return res.join("");
}

let str="acciojob";
let indices=[4,5,6,7,0,2,1,3];
console.log(shuffleString(str,indices));