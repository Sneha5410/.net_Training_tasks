function university() {
    console.log("Decorator calling...");

    return function (target: Function) {
        console.log("Class Name:", target.name);
    };
}

@university()
export class College {
    name: string;

    constructor(name: string) {
        this.name = name;
        console.log("College object created");
    }
}