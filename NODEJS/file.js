const fs=require("fs");

//synchronously write data to a file
//fs.writeFileSync("./test.txt","Hello, this is a sample text written to the file.");

//Asynchronously read data from a file
// fs.writeFile("./test1.txt","Hello, this is a sample text written asynchronously to the file.",(err)=>{
//     if(err) throw err;
//     console.log("File has been written successfully.");
// }
// );

//reading file
//utf-8 encoding is used to read the file as a string 
//synchronously read data from a file
// const data=fs.readFileSync("./test.txt","utf-8")
// console.log(data);

// //asynchronously read data from a file don't return anything.
// fs.readFile("./test1.txt","utf-8",(err,data)=>{
//     if(err) throw err;
//     console.log(data);
// });

// fs.appendFileSync("./test.txt",new Date().toString());
// fs.cpSync("./test.txt","./test2.txt");
// fs.unlinkSync("./test2.txt");
console.log(fs.statSync("./test.txt"));
fs.mkdirSync("testDir/a/b/c",{recursive:true});


