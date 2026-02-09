function capitalize(x) {
  return x.charAt(0).toUpperCase() + x.slice(1);
}
function reverse(x) {
  return x.split("").reverse().join("");
}
const calculator = {
  add: function (a, b) {
    return a + b;
  },
  subtract: function (a, b) {
    return a - b;
  },
  multiply: function (a, b) {
    return a * b;
  },
  divide: function (a, b) {
    return a / b;
  },
};
function caesarCipher(str, factor) {
  let ans = "",
    x;
  for (let i = 0; i < str.length; i++) {
    x = str.charCodeAt(i);
    if (x >= 97 && x <= 122) {
      ans += String.fromCharCode(97 + ((x - 97 + factor) % 26));
    } else if (x >= 65 && x <= 90) {
      ans += String.fromCharCode(65 + ((x - 65 + factor) % 26));
    } else {
      ans += str.charAt(i);
    }
  }
  return ans;
}
module.exports = { capitalize, reverse, calculator, caesarCipher };
