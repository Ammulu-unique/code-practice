/*Word from Keyboard
You are given array of strings, you need to print words from that array which can be typed using only one row of Keyboard.

First row of keyboard = "qwertyuiop"

Second row of keyboard = "asdfghjkl"

Third row of keyboard = "zxcvbnm"*/

function keyboard(arr) {
  let row1 = new Set("qwertyuiop");
  let row2 = new Set("asdfghjkl");
  let row3 = new Set("zxcvbnm");
  let row = "";
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    let word = arr[i].toLowerCase();
    if (row1.has(word[0])) {
      row = row1;
    } else if (row2.has(word[0])) {
      row = row2;
    } else if (row3.has(word[0])) {
      row = row3;
    }
    let valid = true;
    for (let j = 0; j < word.length; j++) {
      if (!row.has(word[j])) {
        valid = false;
        break;
      }
    }
    if (valid) {
      res.push(word);
    }
  }
  return res.join(" ");
}

let arr =["horse","peter","jass"];
console.log(keyboard(arr));
