import Employee, { type EmployeeStatus } from "./Employee";
import type Department from "./Department";

export default class Manager extends Employee {
    constructor(
        employeeId: number,
        employeeName: string,
        email: string,
        salary: number,
        department: Department,
        public teamSize: number,
        status: EmployeeStatus = "Active"
    ) {
        super({
            employeeId,
            employeeName,
            email,
            salary,
            department,
            status
        });
    }

    manageTeam(): void {
        console.log(`${this.employeeName} manages a team of ${this.teamSize} employees.`);
    }
}
