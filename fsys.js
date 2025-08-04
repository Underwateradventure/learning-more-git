let fs = require(`fs`);

// // 3 parameters can go: text file, text content, callback function
// append = adding something to a file
// fs.writeFile = remove and add something to a file

//  fs.writeFile(`text.txt`, `I am writing..`, ()=>{
//      console.log("File was written successfully");
//  });

// let fs = require('fs');
// fs.writeFile('newFile.txt', "Existing file.." , ()=>{
//     console.log("File was written successfully");
// });

//  let content = "To write into a file in Node.js."
//  fs.writeFile(`text.txt`, content, () => {
//      console.log("file created");
//  });

// let content = "To write into a file in Node.js.";7
// fs.writeFile(`my.txt`, content, () => {
//     console.log("file created");
// });

//read from file 
// fs.readFile(`my.txt`, `utf8`, (err, data) => {
//     if (err) {
//         console.log("Error in reading file " + err);
//     } else {
//         console.log(data);
//     }
// });

// Append
// to add info to a file indirectly
// fs.appendFile(`text.txt`, "\n this text is in a new line", () => {
//     console.log("Sucessfully appended")
// });

// // \n means text goes on a new line


// // to delete a file
// fs.unlink(`text.txt`, () => {
//     console.log("file unlinked")
// });

// // to delete file function
// let deleteFile = () => {
//     fs.unlink(`./newFolder/text.txt`, () => {
//     console.log("file unlinked")
// });
// }
// can delet file after specific time
// setTimeout( () => {
//     //deleteFile();
// }, 1000 * 60 * 60);

// append func
// let appendFun = () => {
//     fs.appendFile(`my.txt`, "\n this text is in a new line", () => {
//     console.log("Sucessfully appended")
// });
// }


let writeFileFunc = () => {
    fs.writeFile(`text.txt`, "", () => {
        console.log("info deleted")
    });
}

setTimeout( () => {
    writeFileFunc();
}, 5000);