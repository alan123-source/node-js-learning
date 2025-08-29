 // GLOBALS - NO WINDOW !!!
 //__dirname - path to current directory
 //__filename -file name
 //require - function to use modules(commonJS)
 //module - info about current module (file)
 //process - info about env whre the program is being executed  

 /* in node there is no window object we cannot use data object manipulation  but there are certain global variables anyehre in th eapplication you can access it __dirname which help us to get the ditrectory while __filename which make it access files and require is a function which make the developper use the modules in the project  process gives info about env where the program is being executed*/ 

 // in node js we have set interval and set timeout

 setInterval(()=>{
  
  console.log("hello world");

 },1000)

 // when you need to run something you dont need to write node  filename.js you just need to write node filename

 //vedio 29.34 - next day from modules