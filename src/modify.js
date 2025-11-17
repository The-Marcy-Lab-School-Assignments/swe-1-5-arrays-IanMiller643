const uppercaseAll = (...args) => {
  let words = [];
  for (const arr of args) {
    words.push(arr.toUpperCase());
  }
  return words;
};
const destructureCoordinates = (coordinates) => {
  const [x, y] = coordinates;
  return `X is: ${x}, Y is: ${y}`; // no touching this line!
};

module.exports = {
  uppercaseAll,
  destructureCoordinates,
};
