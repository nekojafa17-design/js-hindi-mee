// score in number converted to string
let score = 33
console.log(typeof (score))

let valueInNumber = String (score)
console.log(typeof valueInNumber)
console.log(valueInNumber)

// marks in string converted to number

let marks ="33"
let min=Number (marks)
console.log( typeof min)
console.log(min)

// what if string is 33abc can it be converted to numbers ?
let sting="33abc"  // execute then just one time change it to ABC
let kick= Number (sting)
console.log(typeof kick )
console.log(kick)


// hitesh in number, can it be converted ?
let name="hitesh"
let nin=Number (name) //??
console.log(typeof nin)
console.log(nin)

// null and undefined 
let buses=null // can null be converted to string?
let vin= Number(buses)
console.log(typeof vin)
console.log(vin)
  // OR

  let inn=String(buses)
  console.log(typeof inn)
  console.log(inn)

  // undefined 

  let people = undefined
  let mint= Number (people) // converted to string 
  console.log(typeof mint)
  console.log (mint)
// OR
let pint =String (people)
console.log(typeof pint)
console.log(pint)
  