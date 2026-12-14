import { Personen } from "./Personen/personen.ts";
import { Klasse } from "./Klasse/klasse.ts";

export class Schueler extends Personen {
    private _schuelerID: string;
    private _klasse: Klasse;

    constructor(
        schuelerID: string,
        name: string,
        vorname: string,
        alter: number,
        klasse: Klasse
    ) {
        super(name, vorname, alter);
        this._schuelerID = schuelerID;
        this._klasse = klasse;
    }

    get schuelerID(): string {
        return this._schuelerID;
    }

    set schuelerID(schuelerID: string) {
        this._schuelerID = schuelerID;
    }

    get klasse(): Klasse {
        return this._klasse;
    }

    set klasse(klasse: Klasse) {
        this._klasse = klasse;
    }
}