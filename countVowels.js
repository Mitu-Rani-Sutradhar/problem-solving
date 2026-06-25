function countVowels(str) {
  const vowels = new Set("aeiouAEIOU");
  let count = 0;
  for (const ch of str) {
    if (vowels.has(ch)) count++;
  }
  return count;
}

console.log(countVowels("Programming")); 