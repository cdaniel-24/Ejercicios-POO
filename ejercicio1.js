class Persona{
    nombre;
    edad;
    pais;
    constructor(nombre,edad,pais){
        this.nombre=nombre;
        this.edad=edad;
        this.pais=pais;
    }
    detalles(){
        console.log (`hola me llamo ${this.nombre} tengo ${this.edad} y vivo en ${this.pais}`)
    }
}

let persona1=new Persona("Carlos", 18, "colombia");
persona1.detalles()

let persona2=new Persona("Sofia", 20, "españa");
persona2.detalles()