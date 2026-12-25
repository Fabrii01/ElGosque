// Construcción de solicitudes de pedido, compartida por el carrito y el asistente IA (REQ-F05)

// Precio base: S/ 18 por 1/4 kg (0.25 kg) = S/ 72 por kg
export const PRECIO_CUARTO_KG = 18;
export const CUARTO_KG = 0.25;

// El café verde solo se vende en grano
export const presentacionesDisponibles = (producto) => (producto.tipo === 'Verde' ? ['En grano'] : ['En grano', 'Molido']);

// Corrige la presentación de un producto del catálogo si no es válida para su tipo (p. ej. Verde + Molido)
export const ajustarPresentacion = (producto) => {
  const disponibles = presentacionesDisponibles(producto);
  return disponibles.includes(producto.presentacion) ? producto : { ...producto, presentacion: disponibles[0] };
};

// Calcula el precio según la cantidad en kg (mínimo 1/4 kg, incrementos de 1/4 kg)
export const calcularPrecioTotal = (cantidadKg) => {
  const cuartos = cantidadKg / CUARTO_KG;
  return cuartos * PRECIO_CUARTO_KG;
};

// El precio se calcula en base a la cantidad en kg (cantidad = kg, no unidades)
export const crearItemSolicitud = (producto, cantidadKg, presentacion) => {
  const precioTotal = calcularPrecioTotal(cantidadKg);
  return {
    nombre: producto.nombre,
    cantidad: cantidadKg,
    peso: `${cantidadKg} kg`,
    presentacion,
    precioUnitario: PRECIO_CUARTO_KG, // Precio por 1/4 kg
    subtotal: precioTotal,
  };
};

export const calcularTotalItems = (items) => items.reduce((sum, item) => sum + item.subtotal, 0);

// Documento final de la solicitud; los datos del cliente salen de su perfil (REQ-F02-01).
// La frecuencia de compra ya no se pide (un cliente nuevo no la conoce); los pedidos antiguos la conservan.
export const crearSolicitud = ({ codigo, userData, contacto, productos, origen }) => ({
  codigo,
  clienteId: userData.uid,
  clienteNombre: userData.nombre || '',
  clienteEmail: userData.email || '',
  telefono: contacto.telefono,
  ciudad: contacto.ciudad,
  negocio: contacto.negocio,
  productos,
  total: calcularTotalItems(productos),
  estado: 'Pendiente',
  ...(origen && { origen }),
});
