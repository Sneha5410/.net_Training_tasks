"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Employee_1 = __importDefault(require("./Employee"));
class Manager extends Employee_1.default {
    constructor(employeeId, employeeName, email, salary, department, teamSize, status = "Active") {
        super({
            employeeId,
            employeeName,
            email,
            salary,
            department,
            status
        });
        this.teamSize = teamSize;
    }
    manageTeam() {
        console.log(`${this.employeeName} manages a team of ${this.teamSize} employees.`);
    }
}
exports.default = Manager;
