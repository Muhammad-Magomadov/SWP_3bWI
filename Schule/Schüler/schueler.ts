export class Schueler {
    private _SchuelerID: string
    private _Name: string
    private _Alter: number

    constructor(SchuelerID: string, Name: string, Alter: number) {
        this._SchuelerID = SchuelerID
        this._Name = Name
        this._Alter = Alter
    }

    // Getter and Setter methods
    get SchuelerID(): string {
        return this._SchuelerID
    }

    set SchuelerID(SchuelerID: string) {
        this._SchuelerID = SchuelerID
    }

    get Name(): string {
        return this._Name
    }

    set Name(Name: string) {
        this._Name = Name
    }

    get Alter(): number {
        return this._Alter
    }

    set Alter(Alter: number) {
        this._Alter = Alter
    }
}