/*All substrings of a string
Given a string str, print all possible non-empty substrings of str, in order of occurrence in the string.*/

function subStrings(str){
    let n=str.length;
    for(let i=0;i<n;i++){
        for(let j=i+1;j<=n;j++){
            console.log(str.slice(i,j));
        }
    }
}

let str="abc";
subStrings(str);