import fs from "fs";
import crypto from "crypto";
import Joi from "joi";
import calcularGanancia from "../helpers/suma.js";
import ServiceData from "../service/data.service.js";

const schema = Joi.object({
  nombre: Joi.string().trim().required(),
  apellido: Joi.string().trim().required(),
  cedula: Joi.string().pattern(/^[0-9]+$/).required(), 
  tipo: Joi.string().valid("nuevo", "renovado").required(),
  NroDeCuenta: Joi.string().min(6).required(),
  monto: Joi.number().positive().required(),
  
});

const ReadBy = async (req, res) => {
  try {
    const usuarios = await ServiceData.readAll(); // devuelve array

    if (usuarios.length > 0) {
      return res.json(usuarios);
    } else {
      return res.status(404).json({ mensaje: "No se encontró ningún usuario" });
    }
  } catch (error) {
    console.error("Error en ReadBy:", error);
    return res.status(500).json({ error: "Error al leer los datos" });
  }
};

const ReadById = async (req, res) => {
  try {
    const { id } = req.params;

    const usuario = await ServiceData.readId(id);

    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    } else {
      return res.json(usuario);
    }
  } catch (error) {
    console.error("Error en ReadById:", error);
    return res.status(500).json({ error: "Error al obtener el usuario" });
  }
};


const CreateUsers = async (req, res) => {
  try {
    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { nombre, apellido, cedula, tipo, NroDeCuenta, monto } = value;

    const resultado = calcularGanancia(monto, tipo);
    if (resultado.error) {
      return res.status(400).json({ error: resultado.error });
    }

    const id = crypto.randomBytes(12).toString("hex");

    // Incluir también el resultado de la ganancia
    const nuevoObjeto = {
      id,
      nombre,
      apellido,
      cedula,
      tipo,
      NroDeCuenta,
      monto,
      ganancia: resultado.ganancia,
      porcentaje: resultado.porcentaje,
      mensaje: resultado.mensaje,
    };

    const datos = await ServiceData.readAll();

    // Verificar si el ID ya existe (esto no es necesario con ID aleatorio, pero se puede dejar)
    const existe = datos.find(
      (item) => item.id === id || item.cedula === cedula 
    );
    if (existe) {
      return res
        .status(409)
        .json({ error: "Ya existe un registro con ese ID" });
    }

    await ServiceData.createone(nuevoObjeto);

    return res.status(201).json({
      mensaje: "Datos guardados correctamente",
      datos: nuevoObjeto,
    });
  } catch (error) {
    console.error("Error en CreateOne:", error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};


const updateId = async (req, res) => {
  try {
    const { id } = req.params; 
    const data = req.body; 

    // Validación con Joi
    const { error, value } = schema.validate(data);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    // Actualizar en la BD
    const updated = await ServiceData.update(id, value);

    if (!updated) {
      return res.status(404).json({ error: "No encontrado" });
    }

    // ✅ Calcular ganancia usando monto + tipo
    const resultadoGanancia = calcularGanancia( updated.tipo,Number(updated.monto));

    // Si hay error en el cálculo
    if (resultadoGanancia.error) {
      return res.status(400).json({ error: resultadoGanancia.error });
    }

    // ✅ Mezclar el objeto actualizado con la ganancia
    const responseData = {
      ...updated,
      ganancia: resultadoGanancia.ganancia,
      porcentaje: resultadoGanancia.porcentaje,
      mensajeGanancia: resultadoGanancia.mensaje
    };

    return res.json({ 
      message: "Actualizado con éxito", 
      data: responseData 
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error del servidor" });
  }
};

const destroyId = async (req, res) => {
  try {
    const { id } = req.params;

    console.log("Buscando id:", id);

    const destoyer = await ServiceData.destroy(id);

    if (!destoyer) {
      return res.status(404).json({ error: "No encontrado" });
    }

    return res.json({ message: "Borrado con éxito", destoyer });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error del servidor" });
  }
};

const ReadAll = async (req, res) => {
  try {
    const usuarios = await ServiceData.readAll(); // devuelve array

    if (usuarios.length === 0) {
      return res.status(404).json({ mensaje: "No se encontró ningún usuario" });
    }

    // Parámetros de paginado (page = página actual, limit = cantidad por página)
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    // Calcular índices
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    // Cortar el array
    const usuariosPaginados = usuarios.slice(startIndex, endIndex);

    // Respuesta con metadata de paginación
    return res.json({
      total: usuarios.length,
      page,
      limit,
      totalPages: Math.ceil(usuarios.length / limit),
      data: usuariosPaginados
    });

  } catch (error) {
    console.error("Error en ReadBy:", error);
    return res.status(500).json({ error: "Error al leer los datos" });
  }
};


export { ReadBy, ReadById,CreateUsers, updateId, destroyId,ReadAll };
