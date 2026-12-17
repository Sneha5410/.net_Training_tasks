"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
const propertyValues = new WeakMap();
function Required(target, propertyKey) {
    const valuesForProperty = (instance) => {
        let values = propertyValues.get(instance);
        if (!values) {
            values = new Map();
            propertyValues.set(instance, values);
        }
        return values;
    };
    Object.defineProperty(target, propertyKey, {
        get: function () {
            return valuesForProperty(this).get(propertyKey);
        },
        set: function (value) {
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
