//check for a palindrome

function palindrome(str){
    let n=str.length;
    let left=0;
    let right=n-1;
    while(left<right){
        while(left<right && !/[a-zA-Z0-9]/.test(str[left])){
            left++;
        }
        while(left<right && !/[a-zA-Z0-9]/.test(str[right])){
            right--;
        }
        if(str[left].toLowerCase()!==str[right].toLowerCase()){
            return 0;
        }
        left++;
        right--;
    }
    return 1;
}

let str="&bba*";
console.log(palindrome(str))

/*### Regular Expressions (Regex) in JavaScript

Regex is used to search, match, and validate patterns in strings.

**Pattern:**
```javascript
/[a-zA-Z0-9]/
```

- `a-z` → Lowercase letters
- `A-Z` → Uppercase letters
- `0-9` → Digits

**`.test()` method:** Checks whether a character matches the given pattern. Returns `true` or `false`.

```javascript
/[a-zA-Z0-9]/.test('a'); // true
/[a-zA-Z0-9]/.test('5'); // true
/[a-zA-Z0-9]/.test('&'); // false
```

**Using `!` (NOT operator):**
```javascript
!/[a-zA-Z0-9]/.test('&'); // true
```
Returns true when the character is NOT a letter or digit.

**Palindrome application:**
```javascript
while(left < right && !/[a-zA-Z0-9]/.test(str[left])){
    left++;
}
```
This skips special characters and spaces while checking a palindrome.

note
- Use Regex when you want to ignore special characters, spaces, or punctuation.
- Don't use Regex when every character, including special characters, must be compared.*/

