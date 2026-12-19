// const encrypt = (message, key) => {
//   let encryptedMsg = "";

//   for (let i = 0; i < message.length; i++) {
//     const code = message.charCodeAt(i);
//     const shift = key.charCodeAt(i % key.length);

//     encryptedMsg += String.fromCharCode(code + shift);
//   }

//   return encryptedMsg;
// };

// const decrypt = (message, key) => {
//   let decryptedMsg = "";

//   for (let i = 0; i < message.length; i++) {
//     const code = message.charCodeAt(i);
//     const shift = key.charCodeAt(i % key.length);

//     decryptedMsg += String.fromCharCode(code - shift);
//   }

//   return decryptedMsg;
// };

// const encrypt = (message, key) => {
//   let encryptedMsg = "";

//   const random = Math.floor(Math.random() * 256);

//   for (let i = 0; i < message.length; i++) {
//     const code = message.charCodeAt(i);
//     const shift = key.charCodeAt(i % key.length);

//     encryptedMsg += String.fromCharCode(code + shift + random);
//   }

//   return random + ":" + encryptedMsg;
// };

// const decrypt = (message, key) => {
//   const [random, encryptedMsg] = message.split(":");

//   let decryptedMsg = "";

//   for (let i = 0; i < encryptedMsg.length; i++) {
//     const code = encryptedMsg.charCodeAt(i);
//     const shift = key.charCodeAt(i % key.length);

//     decryptedMsg += String.fromCharCode(code - shift - Number(random));
//   }

//   return decryptedMsg;
// };

const encrypt = (message, key) => {
  let encryptedMsg = "";

  const random = Math.floor(Math.random() * 256);

  for (let i = 0; i < message.length; i++) {
    const code = message.charCodeAt(i);
    const shift = key.charCodeAt(i % key.length);

    const encryptedCode = code + shift + random;

    encryptedMsg += encryptedCode.toString(16).padStart(4, "0");
  }

  return random + ":" + encryptedMsg;
};

const decrypt = (message, key) => {
  if (!message || !key || !message.includes(":")) {
    return null;
  }

  const [random, encryptedMsg] = message.split(":");

  if (
    !encryptedMsg ||
    !/^[0-9a-f]+$/i.test(encryptedMsg) ||
    encryptedMsg.length % 4 !== 0
  ) {
    return null;
  }

  let decryptedMsg = "";

  for (let i = 0; i < encryptedMsg.length; i += 4) {
    const encryptedCode = parseInt(encryptedMsg.slice(i, i + 4), 16);
    const shift = key.charCodeAt((i / 4) % key.length);

    const originalCode = encryptedCode - shift - Number(random);

    decryptedMsg += String.fromCharCode(originalCode);
  }

  return decryptedMsg;
};

module.exports = {
  encrypt,
  decrypt,
};
