import {reservas, CrearModelo} from "../models/ReservaModel.js";

export const getReservas = (req, res) => {
  const { estado } = req.query;
  if (estado) {
    const filtradas = reservas.filter(
      (r) => r.estado.toLowerCase() === estado.toLowerCase()
    );
    return res.json(filtradas);
  }
  res.json(reservas);
};

export const getReservasByEstado = (req, res) => {
  const { estado } = req.params;
  const filtradas = reservas.filter(
    (r) => r.estado.toLowerCase() === estado.toLowerCase()
  );
  res.json(filtradas);
};


export const getReservaById = (req, res) => {
  const { id } = req.params;
  const reserva = reservas.find((r) => r.id === id);
  if (!reserva) {
    return res.status(404).json({ mensaje: 'Reserva no encontrada.' });
  }
  res.json(reserva);
};

//POST
export const createReserva = (req, res) => {
  const{
    nombre_responsable,
    correo_responsable,
    aula,
    fecha,
    hoa_inicio,
    hora_fin,
    motivo,
    participantes,
    estado
  } = req.body;
  if (
    !nombre_responsable ||
    !correo_responsable ||
    !aula ||
    !fecha ||
    !hoa_inicio ||
    !hora_fin ||
    !motivo ||
    !participantes
  ) {
    return res.status(400).json({ mensaje: 'Todos los campos son obligatorios.' });
  }
  const nuevaReserva = CrearModelo(req.body);
    reservas.push(nuevaReserva);
    res.status(201).json(nuevaReserva);
   

};

//PUT
export const updateReserva = (req, res) => {
  const { id } = req.params;
  const index = reservas.findIndex((r) => r.id === id);

  if (index === -1) {
    return res.status(404).json({ mensaje: 'Reserva no encontrada.' });
  }

  const reservaActual = reservas[index];
  const reservaActualizada = {
    ...reservaActual,
    ...req.body,
    id: reservaActual.id,
    fechaCreacion: reservaActual.fechaCreacion
  };

  reservas[index] = reservaActualizada;
  res.json(reservaActualizada);
};
//DELETE
export const deleteReserva = (req, res) => {
    const { id } = req.params;
    const index = reservas.findIndex((r) => r.id === id);

    if (index === -1) {
      return res.status(404).json({ mensaje: 'Reserva no encontrada.' });
    }   
    const reservaEliminada = reservas.splice(index, 1);
    res.json({ mensaje: 'Reserva eliminada.', reserva: reservaEliminada[0] });
  }
