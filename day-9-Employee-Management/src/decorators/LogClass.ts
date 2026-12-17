export function LogClass<T extends { new (...args: any[]): object }>(
    constructor: T
): T {
    console.log(`[Class Decorator] ${constructor.name} class has been decorated.`);
    return constructor;
}
