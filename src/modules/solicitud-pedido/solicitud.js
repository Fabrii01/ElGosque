// Construcción de solicitudes de pedido, compartida por el carrito y el asistente IA (REQ-F05)

// Incremento mínimo
export const CUARTO_KG = 0.25;

// El café verde solo se vende en grano
export const presentacionesDisponibles = (producto) => (producto.tipo === 'Verde' ? ['En grano'] : ['En grano', 'Molido']);

// Corrige la presentación de un producto del catálogo si no es válida para su tipo (p. ej. Verde + Molido)
export const ajustarPresentacion = (producto) => {
  const disponibles = presentacionesDisponibles(producto);
  return disponibles.includes(producto.presentacion) ? producto : { ...producto, presentacion: disponibles[0] };
};

// Calcula el precio según la cantidad en kg y el precio por 1/4 kg del producto
export const calcularPrecioTotal = (cantidadKg, precioCuartoKg) => {
  const cuartos = cantidadKg / CUARTO_KG;
  return cuartos * precioCuartoKg;
};

// El precio se calcula en base a la cantidad en kg (cantidad = kg, no unidades)
export const crearItemSolicitud = (producto, cantidadKg, presentacion) => {
  const precioUnitario = parseFloat(producto.precioReferencial) || 18;
  const precioTotal = calcularPrecioTotal(cantidadKg, precioUnitario);
  return {
    nombre: producto.nombre,
    cantidad: cantidadKg,
    peso: `${cantidadKg} kg`,
    presentacion,
    precioUnitario,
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
