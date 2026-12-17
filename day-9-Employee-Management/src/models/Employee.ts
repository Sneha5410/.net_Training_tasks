import { LogClass } from "../decorators/LogClass";
import { LogMethod } from "../decorators/LogMethod";
import { Required } from "../decorators/Required";
import type Department from "./Department";

export type EmployeeStatus = "Active" | "On Leave" | "Inactive";

export interface EmployeeDetails {
    employeeId: number;
    employeeName: string;
    email: string;
    salary: number;
    department: Department;
    status?: EmployeeStatus;
}

@LogClass
export class Employee {
    @Required
    public employeeId: number;

    @Required
    public employeeName: string;

    @Required
    public email: string;

    public salary: number;
    public department: Department;
    public status: EmployeeStatus;

    constructor(details: EmployeeDetails) {
        this.employeeId = details.employeeId;
        this.employeeName = details.employeeName;
        this.email = details.email;
        this.salary = details.salary;
        this.department = details.department;
        this.status = details.status ?? "Active";
    }

    @LogMethod
    displayDetails(): void {
        console.log(`Employee ID: ${this.employeeId}`);
        console.log(`Name: ${this.employeeName}`);
        console.log(`Email: ${this.email}`);
        console.log(`Salary: ₹${this.salary}`);
        console.log(`Department: ${this.department.departmentName}`);
        console.log(`Status: ${this.status}`);
    }
}

export default Employee;
