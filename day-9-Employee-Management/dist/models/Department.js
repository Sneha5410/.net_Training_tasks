"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Department {
    constructor(departmentId, departmentName, location) {
        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.location = location;
    }
    displayDepartment() {
        console.log(`Department: ${this.departmentName} (ID: ${this.departmentId}), Location: ${this.location ?? "Not specified"}`);
    }
}
exports.default = Department;
