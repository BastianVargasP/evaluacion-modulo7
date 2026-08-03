import { pool } from "../config/db.js";
import Cursor from "pg-cursor";

export const inicio = (req, res) => {
    res.render("index");
};

export const listarPaises = async (req, res) => {

    const limite = Number(req.query.limit) || 5;
    const offset = Number(req.query.offset) || 0;

    const cliente = await pool.connect();

    try {
        const consulta = `
            SELECT
                p.nombre,
                p.continente,
                p.poblacion,
                pp.pib_2019,
                pp.pib_2020
            FROM paises p
            JOIN paises_pib pp
            ON p.nombre = pp.nombre
            ORDER BY p.nombre
        `;

        const cursor = cliente.query(new Cursor(consulta));

        // Saltar registros anteriores

        if (offset > 0) {
            await new Promise((resolve, reject) => {
                cursor.read(offset, (err) => {
                    if (err) reject(err);
                    else resolve();
                });
            });
        }

        // Leer bloque

        const filas = await new Promise((resolve, reject) => {
            cursor.read(limite, (err, rows) => {
                if (err)
                    reject(err);
                else
                    resolve(rows);
            });
        });

        cursor.close(() => {});
        res.json(filas);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    } finally {
        cliente.release();
    }
};

export const crearPais = async (req, res) => {

    const cliente = await pool.connect();

    try {

        const {
            nombre,
            continente,
            poblacion,
            pib2019,
            pib2020
        } = req.body;

        // Iniciar transacción
        await cliente.query("BEGIN");

        // Insertar país
        await cliente.query(
            `
            INSERT INTO paises
            VALUES ($1,$2,$3)
            `,
            [
                nombre,
                continente,
                poblacion
            ]
        );

        // Insertar PIB
        await cliente.query(
            `
            INSERT INTO paises_pib
            VALUES ($1,$2,$3)
            `,
            [
                nombre,
                pib2019,
                pib2020
            ]
        );

        // Registrar acción en la tabla de auditoría
        await cliente.query(
            `
            INSERT INTO paises_data_web
            VALUES ($1,1)
            `,
            [
                nombre
            ]
        );

        // Confirmar cambios
        await cliente.query("COMMIT");

        res.json({
            mensaje: "País agregado correctamente."
        });

    } catch (error) {

        // Si ocurre cualquier error,
        // cancelar toda la transacción.
        await cliente.query("ROLLBACK");

        res.status(500).json({
            error: error.message
        });

    } finally {

        cliente.release();

    }

};

export const eliminarPais = async (req, res) => {

    const cliente = await pool.connect();

    try {

        const { nombre } = req.params;

        // Iniciar transacción
        await cliente.query("BEGIN");

        // Borramos el PIB del país
        await cliente.query(
            `
            DELETE FROM paises_pib
            WHERE nombre = $1
            `,
            [nombre]
        );

        // Borramos el país
        await cliente.query(
            `
            DELETE FROM paises
            WHERE nombre = $1
            `,
            [nombre]
        );

        // Intentamos insertar los valores a la tabla paises_data_web
        await cliente.query(
            `
            INSERT INTO paises_data_web
            VALUES ($1,0)
            `,
            [nombre]
        );

        // Confirmar cambios
        await cliente.query("COMMIT");

        res.json({
            mensaje: "País eliminado correctamente."
        });

    } catch (error) {

        // Si ocurre cualquier error,
        // cancelar toda la transacción.
        await cliente.query("ROLLBACK");

        if (error.code === "23505") {
            return res.status(409).json({
                error: "No fue posible registrar la acción en paises_data_web porque el país ya existe. La transacción fue cancelada."
            });
        }

        res.status(500).json({
            error: error.message
        });
    } finally {

        cliente.release();

    }

};