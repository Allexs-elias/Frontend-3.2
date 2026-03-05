// Clase base
class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    mostrarDetalle() {
        return `Producto: ${this.nombre} <br> Precio: $${this.precio}`;
    }
}

// Clase hija que hereda de Producto
class ProductoElectronico extends Producto {
    constructor(nombre, precio, garantia) {
        super(nombre, precio); // Llama al constructor de la clase padre
        this.garantia = garantia;
    }

    // Sobrescritura del metodo
    mostrarDetalle() {
        return `
            Producto: ${this.nombre} <br>
            Precio: $${this.precio} <br>
            Garantía: ${this.garantia}
        `;
    }
}

// Función para mostrar el producto en el HTML
function mostrarProducto() {
    const producto = new ProductoElectronico("Laptop Gamer", 25000, "2 años");
    document.getElementById("resultado").innerHTML = producto.mostrarDetalle();
}