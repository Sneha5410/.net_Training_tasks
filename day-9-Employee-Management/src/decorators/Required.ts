const propertyValues = new WeakMap<object, Map<string | symbol, unknown>>();

export function Required(target: object, propertyKey: string | symbol): void {
    const valuesForProperty = (instance: object): Map<string | symbol, unknown> => {
        let values = propertyValues.get(instance);
        if (!values) {
            values = new Map<string | symbol, unknown>();
            propertyValues.set(instance, values);
        }
        return values;
    };

    Object.defineProperty(target, propertyKey, {
        get: function (): unknown {
            return valuesForProperty(this).get(propertyKey);
        },
        set: function (value: unknown): void {
            if (value === undefined || value === null ||
                (typeof value === "string" && value.trim() === "")) {
                throw new Error(`${String(propertyKey)} is required and cannot be empty.`);
            }
            valuesForProperty(this).set(propertyKey, value);
        },
        enumerable: true,
        configurable: true
    });
}
