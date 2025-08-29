 //  const fs=require("fs");
//  console.log(fs.readFileSync());

//ingane allathem kodukm
const {readFileSync,writeFileSync}= require('fs');
const first=readFileSync('./content/first.txt','utf8');
console.log(first);
const second=readFileSync('./content/subfolder/test.txt','utf8');//ee utf enthinan vechal  acontent stringil kananan//
console.log(second);

//writefilesyncinakatn 2 parameters varm first one i path example
writeFileSync(
  './content/result.txt',`here is the result:${first},${second}`
)
//if there are any values in the .txt files it will be overwritten  in this process
//thesesare 2 file methods which can be used to read the contents of file and write to a file from scratch
console.log("done with this task");
console.log("starting the next one");