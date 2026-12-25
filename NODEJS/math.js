// function add(a, b) {
//     return a + b;
// }
// function subtract(a, b) {
//     return a - b;
// }
// //default export
// module.exports = {
//     add,
//     subtract
// };
exports.add=(a,b)=>{
    return a+b;
}
exports.subtract=(a,b)=>{
    return a-b;
}
//what are modules in nodejs?
//Modules in Node.js are reusable blocks of code that can be exported from one file and imported into another.
//They help in organizing code into smaller, manageable pieces, making it easier to maintain and scale applications.
//Each file in Node.js is treated as a separate module, and you can use the `require` function to include modules in your application.
//Node.js has a built-in module system that allows developers to create their own modules or use third-party modules available through npm (Node Package Manager).