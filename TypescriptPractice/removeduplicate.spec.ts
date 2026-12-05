function removeDuplicateChars(input: string): string {
  const seen = new Set<string>(); // stores characters we already saw
  let result = ""; // stores the final string without duplicates

  for (const ch of input) {
    if (!seen.has(ch)) {
      seen.add(ch);   // remember this character
      result += ch;   // keep it in the result
    }
  }

  return result;
}

// Example usage
console.log(removeDuplicateChars("banana")); // ban
console.log(removeDuplicateChars("hello"));   // helo
console.log(removeDuplicateChars("programming")); // programin