// const encrypt = function (message, key) {
//     let encryptedMsg = "";

//     for (let i = 0; i < message.length; i++) {
//         const code = message.charCodeAt(i);
//         const shift = key.charCodeAt(i % key.length);

//         encryptedMsg += String.fromCharCode(code + shift);
//     }

//     return encryptedMsg;
// };

// const decrypt = function (message, key) {
//     let decryptedMsg = "";

//     for (let i = 0; i < message.length; i++) {
//         const code = message.charCodeAt(i);
//         const shift = key.charCodeAt(i % key.length);

//         decryptedMsg += String.fromCharCode(code - shift);
//     }

//     return decryptedMsg;
// };


const encrypt = function (message, key) {
    let encryptedMsg = "";

    const random = Math.floor(Math.random() * 256);

    for (let i = 0; i < message.length; i++) {
        const code = message.charCodeAt(i);
        const shift = key.charCodeAt(i % key.length);

        encryptedMsg += String.fromCharCode(code + shift + random);
    }

    return random + ":" + encryptedMsg;
};

const decrypt = function (message, key) {
    const [random, encryptedMsg] = message.split(":");

    let decryptedMsg = "";

    for (let i = 0; i < encryptedMsg.length; i++) {
        const code = encryptedMsg.charCodeAt(i);
        const shift = key.charCodeAt(i % key.length);

        decryptedMsg += String.fromCharCode(code - shift - Number(random));
    }

    return decryptedMsg;
};

module.exports = {
    encrypt,
    decrypt,
};