import Employee, { type EmployeeDetails, type EmployeeStatus } from "./models/Employee";
import Department, { type DepartmentInfo } from "./models/Department";
import Manager from "./models/Manager";
import EmployeeService, { type EmployeeSearchKey } from "./services/EmployeeService";

// Primitive types, arrays, object types, union types and function types.
const companyName: string = "SRGEC Technologies";
const establishedYear: number = 2020;
const isHiring: boolean = true;
const officeLocations: string[] = ["Vijayawada", "Hyderabad"];

type Contact = { phone: string; alternateEmail?: string };
type EmployeeIdOrName = number | string;

const contact: Contact = {
    phone: "9876543210",
    alternateEmail: "hr@example.com"
};

function formatEmployeeCount(count: number): string {
    return `Total employees: ${count}`;
}

function findByIdOrName(key: EmployeeIdOrName): string {
    return `Searching employee using: ${key}`;
}

const departmentInfo: DepartmentInfo = {
    departmentId: 101,
    departmentName: "Artificial Intelligence",
    location: "Hyderabad"
};

const department = new Department(
    departmentInfo.departmentId,
    departmentInfo.departmentName,
    departmentInfo.location
);

const employeeDetails: EmployeeDetails = {
    employeeId: 1001,
    employeeName: "Sneha",
    email: "sneha@example.com",
    salary: 45000,
    department,
    status: "Active"
};

const service = new EmployeeService();

console.log("===== EMPLOYEE MANAGEMENT APPLICATION =====");
console.log(`Company: ${companyName}`);
console.log(`Established: ${establishedYear}`);
console.log(`Hiring: ${isHiring}`);
console.log(`Office locations: ${officeLocations.join(", ")}`);
console.log(`Contact phone: ${contact.phone}`);
console.log(formatEmployeeCount(0));
console.log(findByIdOrName(1001));

department.displayDepartment();

const employee = new Employee(employeeDetails);
service.addEmployee(employee);
employee.displayDetails();

service.updateSalary(1001, 50000);

const manager = new Manager(
    2001,
    "Ananya",
    "ananya@example.com",
    75000,
    department,
    5
);
service.addEmployee(manager);
manager.manageTeam();

console.log("\\n===== EMPLOYEE LIST =====");
service.getAllEmployees().forEach(item => item.displayDetails());

const searchKey: EmployeeSearchKey = "Sneha";
const foundEmployee = service.findEmployee(searchKey);
console.log(`Search result: ${foundEmployee?.employeeName ?? "Not found"}`);

const status: EmployeeStatus = "Active";
console.log(`Employee status type example: ${status}`);

// Demonstrate Required property validation.
console.log("\\n===== REQUIRED PROPERTY VALIDATION =====");
try {
    const invalidEmployee = new Employee({
        employeeId: 1002,
        employeeName: "",
        email: "invalid@example.com",
        salary: 30000,
        department
    });
    console.log(invalidEmployee);
} catch (error) {
    console.log(`Validation message: ${(error as Error).message}`);
}
