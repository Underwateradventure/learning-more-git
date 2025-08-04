require(`./file2`);
require(`./someFiles/file3`);

console.log("file 1");

// calling function from file 2
file2();

console.log("This is " + myName + " from file3")

