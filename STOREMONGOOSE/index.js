import { conectar, desconectar } from "./config/db.js";
import ProductoDAO from "./dao/ProductoDAO.js";
import VentaDAO from "./dao/VentaDAO.js";

async function main() {
    try {
        await conectar().then(() => console.log("Conectado a la base de datos")).catch((error) => {
            console.error("Error de conexión a la base de datos:", error);
            process.exit(1);
        });

        let respCreate = await ProductoDAO.crearProducto({
            nombre: "Galletas",
            precio: 17.90,
            cantidad: 100
        });
        console.log("Producto creado:", respCreate);
        await ProductoDAO.crearProducto({
            nombre: "Coca cola",
            precio: 25.90,
            cantidad: 100
        });

        await ProductoDAO.crearProducto({
            nombre: "Paleta",
            precio: 1.90,
            cantidad: 100
        });

        let productos = await ProductoDAO.obtenerProductos(10);
        console.log("Productos:", productos);

        let productosID = await ProductoDAO.obtenerProductosPorId(respCreate._id);
        console.log("Productos:", productosID);

        const venta = await VentaDAO.crearVenta({ total: 0, iva: 0, productoventa: [] });
        console.log("Venta creada:", venta);

        const ventaConProductos = await VentaDAO.agregaProdyctoAVenta(venta._id, [
            { idProducto: respCreate._id, nombre: respCreate.nombre, precioVenta: respCreate.precio, cantidad: 2 }
        ])

        console.log("Venta con productos:", ventaConProductos);
        
        await desconectar().then(() => console.log("Desconectado a la base de datos")).catch((error) => {
            console.error("Error de conexión a la base de datos:", error);
            process.exit(1);
        });
    } catch (error) {
        console.error(error);
    }
}

main();