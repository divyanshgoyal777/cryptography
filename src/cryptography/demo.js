const { encrypt, decrypt } = require("./src/cryptography");

const key = "HUMAN";
const encrypted = encrypt("Hello, I am Divyansh Goyal", key);

console.log(encrypted);
console.log(decrypt(encrypted, key));
