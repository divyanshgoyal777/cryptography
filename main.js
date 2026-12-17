const { encrypt, decrypt } = require("./cryptography");

const key = "Programmer";
const encrypted = encrypt("Hello, I am Divyansh Goyal", key);

console.log(encrypted);
console.log(decrypt(encrypted, key));
