const { encrypt, decrypt } = require("./cryptography");

const key = "SECRETKEY";
const encrypted = encrypt("Hello, This is a secret message...", key);

console.log(encrypted);
console.log(decrypt(encrypted, key));