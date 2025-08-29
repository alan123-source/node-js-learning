 //modules

 const john='john';
 const peter="peter";

 const sayhi=(name)=>{
  console.log(`hello there is ${name}`);
 }
 sayhi('susan');
 sayhi(john);
 sayhi(peter);
//when we need to use this function from this file in seperate file or aother file there we make use of this modules suppose  we are exportign john and peter we use
module.exports = {

  john,peter
//now we can export this to another file

}

//next we will learn how to acces these variables in another file const names=require('./modules.js') this should be done in file which you widh to use this varibles 