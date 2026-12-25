/*Compressed Strings
You are given a string 'S'. You need to compress it using the following algorithms:

Take an empty string res. For every block of consecutive repeating character, do the following:

If the size of block is 1, concatenate it to the end of `S`.
Else, concatenate the character followed by the size of the block.

Return res after completing the above operations on the whole string*/

function compressed(str){
    let n=str.length;
    let count=1;
    let res="";
    for(let i=0;i<n;i++){
        if(str[i]==str[i+1]){
            count++;
        }else{
            if(count===1){
                res+=str[i];
            }else{
                res+=str[i]+count;
            }
            count=1;
        }
    }
    return res;
}

let str="abc";
console.log(compressed(str));