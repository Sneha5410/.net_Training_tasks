"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(userId, name, email) {
        // protected: accessible in this class and subclasses
        this.accountStatus = "Active";
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
    login() {
        console.log(`${this.name} (${this.email}) logged in successfully.`);
    }
}
exports.User = User;
