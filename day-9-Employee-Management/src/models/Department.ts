export interface DepartmentInfo {
    departmentId: number;
    departmentName: string;
    location?: string;
}

export default class Department implements DepartmentInfo {
    constructor(
        public departmentId: number,
        public departmentName: string,
        public location?: string
    ) {}

    displayDepartment(): void {
        console.log(
            `Department: ${this.departmentName} (ID: ${this.departmentId}), Location: ${this.location ?? "Not specified"}`
        );
    }
}
