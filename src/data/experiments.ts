export type Experiment = {
  slug: string;
  labNumber: string;
  title: string;
  summary: string;
  aim: string;
  introduction: string;
  objectives: string[];
  tools: string[];
  theory: string;
  algorithm: string[];
  demo: "caesar" | "railFence";
  conclusion: string;
};

export const experiments: Experiment[] = [
  {
    slug: "ascii-caesar-cipher",
    labNumber: "01",
    title: "ASCII Caesar Cipher",
    summary: "Shifting character codes with an integer key to encrypt and decrypt text.",
    aim: "Implement ASCII Caesar Cipher encryption and decryption, where one integer key shifts every character along the ASCII table.",
    introduction:
      "The ASCII Caesar Cipher is a substitution cipher that works on numbers instead of letters. Each character of the plaintext is converted to its ASCII value, the key is added to that number, and the sum is turned back into a character. Because the cipher moves through the whole ASCII table, it produces ciphertext from digits, punctuation and symbols as well as letters.",
    objectives: [
      "Understand how characters are stored as ASCII values.",
      "Learn how one key transforms each character.",
      "Write encryption and decryption that hold up across the full 0 to 127 range.",
      "Show the character to code conversion for every step of the message.",
    ],
    tools: ["Python 3", "Visual Studio Code", "Web browser"],
    theory:
      "Every character a computer handles has an ASCII value. A is 65, a is 97, the space is 32, and the standard range stops at 127. The cipher adds the key to the code of a character, takes the remainder after dividing by 128, and converts the result back to a character. With a key of 3, A becomes D and a becomes d. Decryption subtracts the same key and applies the same wrap-around, so a round trip with one key returns the original text. Whitespace is removed before processing, which turns the message into one continuous run of characters and keeps the output clean.",
    algorithm: [
      "Start.",
      "Read the plaintext.",
      "Remove every whitespace character.",
      "Read the integer key, which must be between 0 and 127.",
      "Convert each character to its ASCII value.",
      "Add the key to the value and take the remainder after dividing by 128.",
      "Convert the result back to a character and append it to the ciphertext.",
      "Display the ciphertext and the character to code table for the run.",
      "To decrypt, subtract the key with the same wrap-around instead of adding it.",
      "Display the decrypted text.",
      "Stop.",
    ],
    demo: "caesar",
    conclusion:
      "This experiment shows how far a single integer can move a message. The code is short, and the character to code table makes the transformation easy to follow, which is the useful part. It is also easy to break. Only 128 keys exist, one of them leaves the text unchanged, and a computer can try the rest in a moment, so the ciphertext alone is enough to recover the message. Working in the ASCII range adds a practical wrinkle: some shifted codes fall in the control range from 0 to 31 or land on 127, and those characters do not display or survive a copy. The tool prints the numeric codes so decryption never depends on invisible characters.",
  },
  {
    slug: "rail-fence-cipher",
    labNumber: "02",
    title: "Rail Fence Cipher",
    summary: "Splitting a message into two rails in a zigzag, then reading them back in order.",
    aim: "Implement encryption and decryption with the two-rail Rail Fence Cipher, where characters are dealt onto two rails in a zigzag and read back rail by rail.",
    introduction:
      "The Rail Fence Cipher is a transposition cipher, so it keeps every character and changes only where that character sits. The plaintext is written in a zigzag across two rails: the first character goes on rail 1, the second on rail 2, the third back on rail 1. Reading rail 1 and then rail 2 gives the ciphertext.",
    objectives: [
      "Understand transposition encryption, where positions change and characters do not.",
      "Learn how the two-rail zigzag places characters.",
      "Write encryption and decryption for the two-rail case.",
      "Show the rail arrangement next to the ciphertext.",
    ],
    tools: ["Python 3", "Visual Studio Code", "Web browser"],
    theory:
      "Picture two lines. Characters are dealt onto them in turn, so index 0 lands on rail 1, index 1 on rail 2, index 2 on rail 1, and so on to the end of the message. The ciphertext is the first rail followed by the second. Nothing is substituted, so every character of the plaintext appears in the ciphertext unchanged and only the order differs. To decrypt, the length of the ciphertext decides the split: the first half, rounded up, is rail 1, and the rest is rail 2. Interleaving the two rails rebuilds the plaintext. Unlike Lab 01, this experiment keeps whitespace, since spaces and punctuation are part of the pattern that has to survive the round trip.",
    algorithm: [
      "Start.",
      "Read the plaintext and keep every character, including spaces.",
      "Place characters at even indexes on rail 1.",
      "Place characters at odd indexes on rail 2.",
      "Read rail 1 from left to right, then rail 2.",
      "Join the two rails to get the ciphertext.",
      "Display the rail arrangement and the ciphertext.",
      "To decrypt, split the ciphertext after ceil(n / 2) characters, where n is its length.",
      "Treat the first part as rail 1 and the rest as rail 2, then interleave them.",
      "Display the decrypted text.",
      "Stop.",
    ],
    demo: "railFence",
    conclusion:
      "Encryption by rearrangement is easier to see than to describe, and the two-row zigzag makes that clear in a way the code alone does not. The cipher only permutes characters, so letter frequencies stay exactly as they were in the plaintext, and a frequency count or a short run through a few rail counts usually recovers the message. Two rails also give a fixed split, so anyone who guesses the rail count can undo the cipher by hand.",
  },
];
