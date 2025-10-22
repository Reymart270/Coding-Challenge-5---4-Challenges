function thisLengthThatValue(num1, num2) {
    let newArr = [];                   
    for (let i = 0; i < num1; i++) {   
        newArr.push(num2);             
    }
    return newArr;                     
}


console.log(thisLengthThatValue(3,5));  // [5,5,5]
console.log(thisLengthThatValue(2,10)); // [10,10]
console.log(thisLengthThatValue(3,10)); // [10,10,10]
console.log(thisLengthThatValue(1,55)); // [55]
console.log(thisLengthThatValue(10,2)); // [2,2,2,2,2,2,2,2,2,2]






function addSevenToMost(arr) {
    let newArr = [];                     
    for (let i = 1; i < arr.length; i++) { 
        newArr.push(arr[i] + 7);          
    }
    return newArr;                       
}


console.log(addSevenToMost([1,3,5]));   // [10,12]
console.log(addSevenToMost([1,3,5,7])); // [10,12,14]
console.log(addSevenToMost([5,10,20])); // [17,27]
console.log(addSevenToMost([0,0,0]));   // [7,7]  







function greaterThanSecond(arr) {
    if (arr.length < 2) return false;     
    let secondValue = arr[1];             
    let newArr = [];                      
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > secondValue) {       
            newArr.push(arr[i]);          
        }
    }
    return newArr;                        
}


console.log(greaterThanSecond([1,3,5,7]));  // [5,7]
console.log(greaterThanSecond([0,-3,2,5])); // [0,2,5]
console.log(greaterThanSecond([2]));        // false
console.log(greaterThanSecond([]));         // false
console.log(greaterThanSecond([0,1,2,-5])); // [2]






function firstPlusLength(arr) {
    let sum = arr[0] + arr.length;   
    console.log(sum);                
}


firstPlusLength([1,2,5]);     // logs 4  → (1 + 3)
firstPlusLength([3,0,2,5]);   // logs 7  → (3 + 4)
firstPlusLength([-5,0,2,5]);  // logs -1 → (-5 + 4)
firstPlusLength([1]);         // logs 2  → (1 + 1)
