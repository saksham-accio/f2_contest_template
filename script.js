/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  employees.map((employee) => {
    if (employee.profession === "developer") {
      console.log(employee);  
      }
    });
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  employees.forEach((employee) => {
    if (employee.profession === "developer") {
      console.log(employee);
      }
    });
}

function addData() {
  //Write your code here, just console.log
  employees.push({
    id: 4,
    name: "shazeb",
    age: "24",
    profession: "intern"
    });
}

function removeAdmin() {
  //Write your code here, just console.log
  employees = employees.filter((employee) => {
    return employee.profession !== "admin";
    });
}

function concatenateArray() {
  //Write your code here, just console.log
  let newEmployees = [
    {id: 5, name: "shazeb", age: "25", profession: "developer"},
    {id: 6, name: "kaif", age: "22", profession: "manager"},
    {id: 7, name: "kashan", age: "24", profession: "designer"},
    ];
  let combinedArray = employees.concat(newEmployees);
  console.log(combinedArray);
}
