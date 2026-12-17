"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
class EmployeeService {
    constructor() {
        this.employees = [];
    }
    addEmployee(employee) {
        if (this.employees.some(item => item.employeeId === employee.employeeId)) {
            throw new Error(`Employee ID ${employee.employeeId} already exists.`);
        }
        this.employees.push(employee);
        console.log(`Employee ${employee.employeeName} added successfully.`);
    }
    updateSalary(employeeId, newSalary) {
        if (newSalary < 0) {
            throw new Error("Salary cannot be negative.");
        }
        const employee = this.employees.find(item => item.employeeId === employeeId);
        if (!employee) {
            console.log(`Employee ID ${employeeId} was not found.`);
            return;
        }
        employee.salary = newSalary;
        console.log(`Salary updated for ${employee.employeeName}: ₹${newSalary}`);
    }
    findEmployee(key) {
        return this.employees.find(employee => typeof key === "number"
            ? employee.employeeId === key
            : employee.employeeName.toLowerCase() === key.toLowerCase());
    }
    getAllEmployees() {
        return [...this.employees];
    }
}
exports.EmployeeService = EmployeeService;
__decorate([
    LogServiceMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogServiceMethod
], EmployeeService.prototype, "updateSalary", null);
function LogServiceMethod(target, propertyKey, descriptor) {
    const original = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`[Method Decorator] Executing method: ${propertyKey}`);
        return original.apply(this, args);
    };
    return descriptor;
}
exports.default = EmployeeService;
