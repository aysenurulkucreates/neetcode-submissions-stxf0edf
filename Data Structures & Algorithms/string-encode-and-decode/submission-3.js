// Constraints:
// - strs may be empty, and each string in it may also be empty.
// - Strings can contain any of the 256 ASCII characters (including '#', digits, commas, spaces).
// - Built-in serialization like JSON.stringify is not allowed.
// Key idea: I can't just join with a delimiter, because a string can contain it
// (["a#b", "c"] -> "a#b#c" is ambiguous). So I write each string's length, then '#', then the string.
// - The length tells the decoder exactly how many characters to read, whatever is inside.
// - The '#' marks where the length ends, because the length can have more than one digit.
class Solution {
    encode(strs) {
        let res = '';
        // For each word, append: length + '#' + word ("say" -> "3#say").
        for (let i = 0; i < strs.length; i++) {
            const word = strs[i];
            res += word.length + '#' + word;
        }
        return res;
    }

    decode(str) {
        const res = [];
        // i always points to the start of a block (the first digit of a length).
        let i = 0;

        while (i < str.length) {
            // The first '#' starting from i is always the separator,
            // because the characters between i and j are only digits.
            let j = str.indexOf('#', i);
            // The characters between i and j are the length; convert them to a number.
            let length = Number(str.slice(i, j));
            // Read exactly `length` characters after the '#'; any '#' inside the word is skipped.
            let originalWord = str.slice(j + 1, j + 1 + length);

            res.push(originalWord);

            // Move i to the start of the next block.
            i = j + 1 + length;
        }

        return res;
    }
}
// Time: O(n), where n is the total number of characters; each character is read a constant number of times.
// Space: O(n) for the encoded string and the output list.
