class Bank {
    constructor(nombreBanco) {
        this.nombreBanco= nombreBanco;
        this.sucursales= [];
    }
    agregarSucursal(nombre) {
        this.sucursales.push(nombre);
    }
    eliminarSucursal(nombre) {
        this.sucursales = this.sucursales.filter(sucursal => sucursal !== nombre);
    }
    mostrarSucursales() {
        return this.sucursales;
    }
}


let banco1 = new Bank("Banco Nacional");
banco1.agregarSucursal("Centro");
banco1.agregarSucursal("Norte");
banco1.agregarSucursal("Sur");
console.log("Antes de eliminar:", banco1.mostrarSucursales());
banco1.eliminarSucursal("Norte");
console.log("Después de eliminar:", banco1.mostrarSucursales());