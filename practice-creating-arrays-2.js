//Task 1 - Initializing array

//creating an array with 7 spaces
let newArray = Array(7);

//filling all 7 spaces with Hello
let helloArray = newArray.fill("Hello");
console.log(helloArray);

//Task 2 - Updating Array

let updatedArray= newArray.fill("Hi", 2,5);// filling portion of array from index 2 to index 5 with Hi
console.log(updatedArray);

//Task 3

let numberArray = Array(5);
//using for loop to assign each slot in the Array with numbers
for (let i = 0;i < numberArray.length; i++){
    numberArray[i] = i*10;
}
console.log(numberArray);
