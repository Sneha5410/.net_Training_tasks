export abstract class User {
    // public: accessible from anywhere
    public userId: number;
    public name: string;
    public email: string;

    // protected: accessible in this class and subclasses
    protected accountStatus: string = "Active";

    constructor(userId: number, name: string, email: string) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }

    public login(): void {
        console.log(`${this.name} (${this.email}) logged in successfully.`);
    }

    public abstract displayRole(): void;
}
