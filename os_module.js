 // to import os module 
 const { log } = require("console");
const os=require("os");
// once you write os. you will get all the possible methods you can use using that os object

//info about current user
const user=os.userInfo();
console.log(user)

//method returns the sysytem uptime in seconds
console.log(`sysytem uptime is ${os.uptime()} seconds`);

const currentOs={
   name:os.type(),
   release:os.release(),
   totalmem:os.totalmem(),
   freeMem:os.freemem(),
}
console.log(currentOs);
console.log(currentOs.name);