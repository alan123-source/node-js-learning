 //usual js doesnt allow us to interact with filesystem but node js allows us to do so  one technique is using path module//

 const path=require("path");
 //path seperator 
 console.log(path.sep);
 const filePath= path.join('/content','subfolder','test.txt');
 console.log(filePath);
 //to find base file

 const base=path.basename(filePath);
 console.log(base);
 //if we need to accces a filr ststicaly 
 const abslolute=path.resolve(__dirname,'content');

