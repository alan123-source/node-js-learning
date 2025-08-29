 const {readFile,writeFile}=require("fs");
 readFile('./content/first.txt','utf8',(err,result)=>
   //here we are using a call back function that is (err,result){
 //} which means whenever readfile is performing  it automatically runs that function//
  {
   if(err){
    console.log(err);
    return
   }
    // console.log(result);
    const first=result;
    readFile('./content/second.txt','utf8',(err,result)=>{
      if(err){

        console.log(err);
        return
      }
      const second=result
      writeFile('./content/result-async.txt',`here is the result :${first},${second}`,(err,result)=>{
        if(err){
          console.log(err);
          return
        }
        console.log(result)
      })
     
    })
 })