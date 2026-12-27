/* console.log(2 > 1);
console.log(2 >= 1);
console.log(2 < 1);
console.log(2 ==1);
console.log(2 !=1);    answer simple true or false */

// problem when we compare different datatypes

// console.log("2">1);
//  console.log("02">1);

// => upp walaa automatically converted to number , but we should not 
// compare different datatypes because it is not predicatble
// ,also type script has strict rules


console.log(null > 0);
console.log(null  == 0);
console.log(null >= 0);
// =>answer bcomes unpredicatble


console.log(undefined > 0);
console.log(undefined >=0);
console.log(undefined ==0);

console.log(undefined ==1);
console.log(undefined >=1);
console.log(undefined >1);

// for undefined everything is false,even if we use less than

// === (strict check) not only check values but also check datatypes
console.log("2" == 2 ); // true,because of conversion
console.log("2" === 2 ); // they are not same in the first place,
                       // because of datatype





