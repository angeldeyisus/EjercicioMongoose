import Venta from "../models/Venta.js";

class VentaDAO {
    constructor() {}

    async crearVenta(ventaData) {
        try {
            const nuevaVenta = new Venta(ventaData);
            return await nuevaVenta.save();
        } catch (error) {
            throw new Error(`Error al crear la venta: ${error.message}`);
        }
    }

    async agregaProdyctoAVenta(idVenta, productoVendido) {
        try {
            const venta = await Venta.findById(idVenta);
            if (!venta) {
                throw new Error('Venta no encontrada');
            }

            venta.productoventa.push(
                ...productoVendido.map(producto => ({
                    idProducto: producto.idProducto,
                    precioVenta: producto.precioVenta,
                    cantidad: producto.cantidad,
                    subtotal: producto.precioVenta * producto.cantidad
                })
            ));
            
            return await venta.save();
        } catch (error) {
            throw new Error(`Error al agregar el producto a la venta: ${error.message}`);
        }
    }

    async obtenerVentas(limite = 10) {
        try {
            return await Venta.find().limit(limite);
        } catch (error) {
            throw new Error(`Error al obtener las ventas: ${error.message}`);
        }
    }
}

export default new VentaDAO();