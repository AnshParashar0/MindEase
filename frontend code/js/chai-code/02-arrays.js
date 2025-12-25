const previousTenYearsMarks = [34, 23, 24, 25, 26, 27, 28, 29, 30, 31];
console.log(previousTenYearsMarks[4]); //26
console.log(previousTenYearsMarks.length); //10
console.log(previousTenYearsMarks[5 - 1]); //26



//ARRAY METHODS



// adding an element to the end of the array
previousTenYearsMarks.push(32);
console.log(previousTenYearsMarks); //[34, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32]

// removing the 4 element from the array
previousTenYearsMarks.splice(3, 1); //here 1 means we are removing 1 element
console.log(previousTenYearsMarks); //[34, 23, 24, 26, 27, 28, 29, 30, 31, 32]

// removing the last element from the array
previousTenYearsMarks.pop();
console.log(previousTenYearsMarks); //[34, 23, 24, 26, 27, 28, 29, 30, 31]

// adding an element to the start of the array
previousTenYearsMarks.unshift(22);
console.log(previousTenYearsMarks); //[22, 34, 23, 24, 26, 27, 28, 29, 30, 31]

// removing the first element from the array
previousTenYearsMarks.shift();
console.log(previousTenYearsMarks); //[34, 23, 24, 26, 27, 28, 29, 30, 31]

// finding the index of an element in the array
console.log(previousTenYearsMarks.indexOf(27)); //5

// finding if an element is present in the array
console.log(previousTenYearsMarks.includes(27)); //true

// adding an 100 200 300 at index 2
previousTenYearsMarks.splice(2, 0, 100, 200, 300);
console.log(previousTenYearsMarks); //[34, 23, 100, 200, 300, 24, 26, 27, 28, 29, 30, 31]




const newarray = previousTenYearsMarks.join()
console.log(newarray);
console.log(typeof newarray); 







