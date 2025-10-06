import Producto from "../models/Producto.js";

class ProductoDAO {
    constructor() {}
    async crearProducto(productoData) {
        try {
            const nuevoProducto = new Producto(productoData);
            return await nuevoProducto.save();
        } catch (error) {
            throw new Error(`Error al crear el producto: ${error.message}`);
        }
    }

    async obtenerProductosPorId() {
        try {
            return await Producto.findById();
        } catch (error) {
            throw new Error(`Error al obtener los productos: ${error.message}`);
        }
    }

    async obtenerProductos(limite = 10) {
        return await Producto.find().limit(limite);
    }

    async actualizarProducto(id, datosActualizados) {
        try {
            return await Producto.findByIdAndUpdate(id, datosActualizados, { new: true });
        } catch (error) {
            throw new Error(`Error al actualizar el producto: ${error.message}`);
        }
    }

    async eliminarProducto(id) {
        try {
            return await Producto.findByIdAndDelete(id);
        } catch (error) {
            throw new Error(`Error al eliminar el producto: ${error.message}`);
        }
    }
}

export default new ProductoDAO();