function findDuplicates(arr) {
  const seen = {};
  const duplicates = [];

  for (const num of arr) {
    if (seen[num]) {
      if (!duplicates.includes(num)) {
        duplicates.push(num);
      }
    } else {
      seen[num] = 1;
    }
  }

  return duplicates;
}

console.log(findDuplicates([1, 3, 5, 3, 7, 1]));