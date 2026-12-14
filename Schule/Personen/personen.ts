export class Personen {
    private _name: string;
    private _vorname: string;
    private _alter: number;

    constructor(name: string, vorname: string, alter: number) {
        this._name = name;
        this._vorname = vorname;
        this._alter = alter;
    }

    set name(name: string) {
        this._name = name;
    }

    get name(): string {
        return this._name;
    }

    set vorname(vorname: string) {
        this._vorname = vorname;
    }

    get vorname(): string {
        return this._vorname;
    }

    set alter(alter: number) {
        this._alter = alter;
    }

    get alter(): number {
        return this._alter;
    }

}
