let to_do = [];

let request = prompt("Please enter your request");

while (true) {

  if (request === "quit") {
    console.log("Quitting app");
    break;
  }

  if (request === "list") {
    console.log("------------");
    for (let i = 0; i < to_do.length; i++) {  
      console.log(i, to_do[i]);
    }
    console.log("------------");
  }

  else if (request === "add") {
    let task = prompt("Please enter the task you want to add");
    to_do.push(task);
    console.log("Task added");
  }

  else if (request === "delete") {
    let idx = Number(prompt("Please enter the task index"));
    if (idx >= 0 && idx < to_do.length) {
      console.log(`Deleted: ${to_do[idx]}`);
      to_do.splice(idx, 1);
    } else {
      console.log("Invalid index");
    }
  }

  else {
    console.log("Enter a valid request (list, add, delete, quit)");
  }

  request = prompt("Please enter your request");
}
