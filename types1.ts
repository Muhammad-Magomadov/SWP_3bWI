
class Tier {
    private _name: string;
    private _farbe: string;
    private _gewicht: number;
    private _alter: number;

    constructor(name: string, farbe: string, gewicht: number, alter: number) {
        this._name = name;
        this._farbe = farbe;
        this._gewicht = gewicht;
        this._alter = alter;
    }

    set farbe(farbe: string) {
        this._farbe = farbe;
    }

    get farbe(): string {
        return this._farbe;
    }

    set name(name: string) {
        this._name = name;
    }   

    get name(): string {
        return this._name;
    }

    public getInfo():string{
        return this._alter + " " + this._farbe + " " + this._gewicht + " " + this._name;
    }

    public printConsole(){
        console.log(this.getInfo());
    }


}

class Affe extends Tier {
    private _anzahlBeine: number;
    private _iqLernen: number;

    constructor(name: string, farbe: string, gewicht: number, alter: number, anzahlBeine: number, iqLernen: number) {
        // Achtung zuerst super aufrufen !! Wieso ?
        super(name, farbe, gewicht, alter); 
        this._anzahlBeine = anzahlBeine;
        this._iqLernen =0;
    }


    get iqLernen(): number {
        return this._iqLernen;
    }

    set iqLernen(i: number) {
        this._iqLernen = i;
    }

    public getInfo2():string{
        return super.getInfo() + " " + this._anzahlBeine + " " + this._iqLernen;
    }
}


const tier = new Tier("tier", "rot", 23, 1);
console.log(tier.getInfo());
tier.printConsole();
const affe = new Affe("Affe", "rot", 10, 1, 5, 0);
console.log(affe.getInfo2());
affe.printConsole();