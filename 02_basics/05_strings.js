const name= "hitesh" // one way to declare string
const repoCount =50 

// console.log(name + repoCount + "value")
console.log(`Hello my name is ${name} and my repoCount is ${repoCount}`); 
// better readable and {to varibales we can change them on the go}

const gameName = new String("hitesh-hc-com") // another way to declare string

console.log(gameName[0])
console.log(gameName.__proto__);

console.log(gameName.length);
console.log(gameName.toUpperCase()); // otiginal string 
console.log(gameName.charAt(2)); // inside number pass,to see at which index it is present
console.log(gameName.indexOf("s")); 
 // if of c that is at two places
console.log(gameName.indexOf("c")); // onlycame at first place it is

console.log(gameName.substring());
const newString = gameName.substring(-6,3) // last value not included
console.log(newString) // if we give negative,i wont obey ? then show what?
                 // 0 sai start and give till index of 3

const anotherString=gameName.slice(-8,6) // interesting,we can give negative value 
                                        // and reversse sai start

     console.log(anotherString)  
     
     // *************** TRIM AND REPLACE METHOD*******//
     
     const newStringOne = "  hitesh   " // i dont want spaces to get stored in databases
     console.log(newStringOne )
     console.log(newStringOne.trim ())

const url ="https://hitesh.com/hitesh%20choudhary" // browser doesnt understand spaces in link,
                                                    // it gets automatically converted to %20
    url.replace("%20","-")
    console.log(url.replace("%20","-"))


    console.log(url.includes ("-")) // we can ask questions too,
                                    // ""neccessary
     // Q? WHY %20 IS PRESENT BUT THE - WE REPLAED I WITH IS NOT PRESENT,
      // BECASUE WE ARE USING URL   IN LINE36    
      
      

      console.log(gameName.split("-")) 
      console.log(gameName.blink());