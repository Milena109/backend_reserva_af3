import { DataTypes } from "sequelize";
import { sequelize } from "../db/conexion.js";
import { v4 as uuidv4 } from 'uuid';
export const reservas = [];

export const CrearModelo = (data)=>{
    return{
        id:uuidv4(),
        nombre_responsable:data.nombre_responsable,
        correo_responsable:data.correo_responsable,
        aula:data.aula,
        fecha:data.fecha,
        hoa_inicio:data.hoa_inicio,
        hora_fin:data.hora_fin,
        motivo:data.motivo,
        participantes:number(data.participantes),
        estado:data.estado || "pendiente",
        fecha_creacion:new Date().toISOString()

    };
};




    
    