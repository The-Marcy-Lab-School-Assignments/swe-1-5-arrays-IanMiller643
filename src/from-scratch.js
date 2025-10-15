const addToFrontOrBack = (arr, value, isFront) => {
  if (isFront) {
    arr.unshift(value);
  }
  else {
    arr.push(value);
  }
};

const reverseString = (str) => {
  let strToArr = str.split("");
  let reversed = strToArr.reverse();

  return reversed.join("");
};

const newArrayFullOf = (value, numOfValue) => {
  const arr = [];
  for (let i = 0; i < numOfValue; i++) {
    arr.push(value);
  }
  return arr;
};

const insertIntoMiddle = (arr, value) => {
  arr.splice(arr.length / 2, 0, value);
  return arr;
};

const deleteFromMiddle = (arr, value) => {
  arr.splice(arr.length / 2, 1);
  return arr;
};

const isRightIndex = (arr, value, index) => {
  if (arr[index] === value) {
    return true;
  }
  else {
    return false;
  }
};

const roundAllNumsDown = (arr) => {
  let newArr = [];
  for (let i = 0; i < arr.length; i++) {
    newArr.push(Math.floor(arr[i]));
  }
  return newArr;
};

const getAllYCoordinates = (arrOfCoords) => {
  yCoords = [];
  for (let i = 0; i < arrOfCoords.length; i++) {
    yCoords.push(arrOfCoords[i][1]);
  }
  return yCoords;
};

module.exports = {
  addToFrontOrBack,
  reverseString,
  newArrayFullOf,
  insertIntoMiddle,
  deleteFromMiddle,
  isRightIndex,
  roundAllNumsDown,
  getAllYCoordinates,
};
