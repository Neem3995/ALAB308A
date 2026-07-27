function trampoline(functionToRun) {
  let result = functionToRun;

  while (typeof result === "function") {
    result = result();
  }

  return result;
}

function flattenArray(items, flatArray = []) {
  if (items.length === 0) {
    return flatArray;
  }

  const [firstItem, ...remainingItems] = items;

  if (Array.isArray(firstItem)) {
    return () =>
      flattenArray([...firstItem, ...remainingItems], flatArray);
  }

  flatArray.push(firstItem);

  return () => flattenArray(remainingItems, flatArray);
}

const nestedArray = [1, [2, [3, [4, 5]]], 6];

const result = trampoline(() => flattenArray(nestedArray));

console.log(result);