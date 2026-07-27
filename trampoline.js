function flattenArray(array) {
  let flatArray = [];

  array.forEach((item) => {
    if (Array.isArray(item)) {
      flatArray = flatArray.concat(flattenArray(item));
    } else {
      flatArray.push(item);
    }
  });

  return flatArray;
}

const nestedArray = [1, [2, [3, [4, 5]]], 6];

console.log(flattenArray(nestedArray));