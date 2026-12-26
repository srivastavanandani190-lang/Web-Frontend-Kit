const http=require('http');
const fs=require('fs');

const myserver=http.createServer((req,res)=>{
    const log=`${Date.now()}:${req.url} New request received\n`;

    fs.appendFile('log.txt',log,(err)=>{
        //res.end('Request logged');
       switch(req.url){
        case '/':
            res.end('Hello from server');
            break;
        case '/about':
            res.end('About page');
            break;
        default:
            res.end('404 Not Found');
       }
    });
});

myserver.listen(3000,()=>{
    console.log('Server is listening on port 3000');
});