/*Camel Case
You are given a string consisting of different words separated by underscores _. You have to convert the string to camel case. The first letter of the entire case should be lowercase.

eg: app_dsd_sdda to appDsdSdda*/

function camelCase(str){
    let n=str.length;
    let res="";
    for(let i=0;i<n;i++){
        if(str[i]=='_'){
            i++;
            res+=str[i].toUpperCase();
        }else{
            res+=str[i];
        }
    }
    return res;
}

let str="ab_cd_dab";
console.log(camelCase(str));