class shape{
    area(){

    }
}

class Circulo extends shape{
    radio;
    constructor(radio){
        super()
        this.radio=radio
    }
    area(){
        return Math.PI * this.radio * this.radio
    }
}

class Triangulo extends shape{
    base;
    altura;
    constructor(base,altura){
        super()
        this.base=base;
        this.altura=altura;
    }
    area(){
        return this.base * this.altura /2
    }
}

let circulo1=new Circulo(8)
console.log("area circulo:",circulo1.area())

let triangulo1=new Triangulo(7, 9)
console.log("area triangulo:", triangulo1.area())