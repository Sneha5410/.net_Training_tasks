import Employee from "../models/Employee";

export type EmployeeSearchKey = number | string;

export class EmployeeService {
    private employees: Employee[] = [];

    @LogServiceMethod
    addEmployee(employee: Employee): void {
        if (this.employees.some(item => item.employeeId === employee.employeeId)) {
            throw new Error(`Employee ID ${employee.employeeId} already exists.`);
        }
        this.employees.push(employee);
        console.log(`Employee ${employee.employeeName} added successfully.`);
    }

    @LogServiceMethod
    updateSalary(employeeId: number, newSalary: number): void {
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

    findEmployee(key: EmployeeSearchKey): Employee | undefined {
        return this.employees.find(employee =>
            typeof key === "number"
                ? employee.employeeId === key
                : employee.employeeName.toLowerCase() === key.toLowerCase()
        );
    }

    getAllEmployees(): Employee[] {
        return [...this.employees];
    }
}

function LogServiceMethod(
    target: object,
    propertyKey: string,
    descriptor: PropertyDescriptor
): PropertyDescriptor {
    const original = descriptor.value as (...args: unknown[]) => unknown;
    descriptor.value = function (...args: unknown[]): unknown {
        console.log(`[Method Decorator] Executing method: ${propertyKey}`);
        return original.apply(this, args);
    };
    return descriptor;
}

export default EmployeeService;
