"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./models/Employee"));
const Department_1 = __importDefault(require("./models/Department"));
const Manager_1 = __importDefault(require("./models/Manager"));
const EmployeeService_1 = __importDefault(require("./services/EmployeeService"));
// Primitive types, arrays, object types, union types and function types.
const companyName = "SRGEC Technologies";
const establishedYear = 2020;
const isHiring = true;
const officeLocations = ["Vijayawada", "Hyderabad"];
const contact = {
    phone: "9876543210",
    alternateEmail: "hr@example.com"
};
function formatEmployeeCount(count) {
    return `Total employees: ${count}`;
}
function findByIdOrName(key) {
    return `Searching employee using: ${key}`;
}
const departmentInfo = {
    departmentId: 101,
    departmentName: "Artificial Intelligence",
    location: "Hyderabad"
};
const department = new Department_1.default(departmentInfo.departmentId, departmentInfo.departmentName, departmentInfo.location);
const employeeDetails = {
    employeeId: 1001,
    employeeName: "Sneha",
    email: "sneha@example.com",
    salary: 45000,
    department,
    status: "Active"
};
const service = new EmployeeService_1.default();
console.log("===== EMPLOYEE MANAGEMENT APPLICATION =====");
console.log(`Company: ${companyName}`);
console.log(`Established: ${establishedYear}`);
console.log(`Hiring: ${isHiring}`);
console.log(`Office locations: ${officeLocations.join(", ")}`);
console.log(`Contact phone: ${contact.phone}`);
console.log(formatEmployeeCount(0));
console.log(findByIdOrName(1001));
department.displayDepartment();
const employee = new Employee_1.default(employeeDetails);
service.addEmployee(employee);
employee.displayDetails();
service.updateSalary(1001, 50000);
const manager = new Manager_1.default(2001, "Ananya", "ananya@example.com", 75000, department, 5);
service.addEmployee(manager);
manager.manageTeam();
console.log("\\n===== EMPLOYEE LIST =====");
service.getAllEmployees().forEach(item => item.displayDetails());
const searchKey = "Sneha";
const foundEmployee = service.findEmployee(searchKey);
console.log(`Search result: ${foundEmployee?.employeeName ?? "Not found"}`);
const status = "Active";
console.log(`Employee status type example: ${status}`);
// Demonstrate Required property validation.
console.log("\\n===== REQUIRED PROPERTY VALIDATION =====");
try {
    const invalidEmployee = new Employee_1.default({
        employeeId: 1002,
        employeeName: "",
        email: "invalid@example.com",
        salary: 30000,
        department
    });
    console.log(invalidEmployee);
}
catch (error) {
    console.log(`Validation message: ${error.message}`);
}
