/*Distinct Palindromic SubStrings
Given a string s, print all the substrings of s that are palindromic. Print all the required substrings in lexicographical order.

A substring is a subset or part of another string, or it is a contiguous sequence of characters within a string.

A lexicographic order is an arrangement of characters, words, or numbers in alphabetical order, that is, the letters are sorted from A-Z.*/

function distinctPalindrome(str){
    let n=str.length;
    let s=new Set();

    function expand(left,right){
        while(left>=0 && right<=str.length && str[left]===str[right]){
            s.add(str.substring(left,right+1));
            left--;
            right++;
        }
    }
    for(let i=0;i<n;i++){
        //odd
        expand(i,i);
        //even
        expand(i,i+1);
    }

    let answer=[...s].sort();
    console.log(answer.join("\n"));
}

let str="abccbc";
distinctPalindrome(str);