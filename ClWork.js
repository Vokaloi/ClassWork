//1
const containsChar = (str, char) => {
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) {
      return true;
    }
  }
  return false;
};

//2
const reverse = (str) => {
  let result = '';
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
};

//3
const wordsToRegister = (str) => {
  let result = '';
  for (let i = 0; i < str.length; i++) {
    if ((i + 1) % 2 === 0) {
      result += str[i].toUpperCase();
    } else {
      result += str[i].toLowerCase();
    }
  }
  return result;
};

//4
const sumOfDigitsInString = (str) => {
  let sum = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (char >= '0' && char <= '9') {
      sum += parseInt(char, 10);
    }
  }
  return sum;
};

//5
const checkChars = (str, target, replacement) => {
  let found = false;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === target) {
      found = true;
      break;
    }
  }
  if (!found) {
    return 'Error';
  }
  let result = '';
  for (let i = 0; i < str.length; i++) {
    if (str[i] === target) {
      result += replacement;
    } else {
      result += str[i];
    }
  }
  return result;
};

//Ну вроде все сделал =D