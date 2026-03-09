const fs = require("fs");

const operation = process.argv[2];

if (operation == "write") {
  // nodemon fsCrud.js write red "this is a colour"
  // write is process.argv[2]
  // red is process.argv[3]
  // "this is a colour" is process.argv[4]

  const name = process.argv[3];
  const content = process.argv[4];
  const fullName = "files/" + name + ".txt";
  // console.log(operation, name, content);

  fs.writeFileSync(fullName, content);
} else if (operation == "read") {
  // nodemon fsCrud.js read apple
  const name = process.argv[3];
  const fullName = "files/" + name + ".txt";

  let data = fs.readFileSync(fullName, "utf-8");
  console.log(data);
} else if (operation == "update") {
  const name = process.argv[3];
  const content = process.argv[4];
  const fullName = "files/" + name + ".txt";
  // console.log(operation, name, content);

  fs.appendFileSync(fullName, content);
} else if (operation == "delete") {
  const name = process.argv[3];
  const fullName = "files/" + name + ".txt";
  // console.log(operation, name, content);

  fs.unlinkSync(fullName);

  
} else {
    console.log("Operation not found")
}

// create or write file
// fs.writeFileSync("files/banana.txt", "This is a fruit");

// delete or unlink file
// fs.unlinkSync("files/banana.txt")

// read or display file
// const data = fs.readFileSync("files/apple.txt","utf-8");
// console.log(data);

// update or edit file
// fs.appendFileSync("files/apple.txt", " and this is good for health")
