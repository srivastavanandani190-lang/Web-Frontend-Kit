const fs=require('fs');
const os=require('os');

console.log(os.cpus().length);
//maximum thread is 4 but we can have more depending on number of cpus a system has.


//sychronous ->blocking code
console.log('start');
const data = fs.readFileSync("./NODEJS/contact.txt", "utf-8");
console.log(data);
console.log('end');

//asynchronous -> non-blocking code
console.log('start');
fs.readFile("./NODEJS/contact.txt", "utf-8", (err, data) => {
    if (err) {
        console.log(err);
    } else {
        console.log(data);
    }
});
console.log('end');

