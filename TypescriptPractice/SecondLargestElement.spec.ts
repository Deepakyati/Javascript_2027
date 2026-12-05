function secondLargest(arr: number[]): number | undefined {
  if (arr.length < 2) {
    return undefined;
  }

  let first = Number.MIN_SAFE_INTEGER;
  let second = Number.MIN_SAFE_INTEGER;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > first) {
      second = first;
      first = arr[i];
    } else if (arr[i] > second && arr[i] !== first) {
      second = arr[i];
    }
  }

  return second;
}

console.log(secondLargest([10, 20])); // 10
console.log(secondLargest([5])); // undefined