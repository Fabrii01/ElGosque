import { useState } from 'react';
import { VARIEDADES_CAFE } from '../../shared/constants';
import { presentacionesDisponibles, ajustarPresentacion } from '../solicitud-pedido/solicitud';
import ModalEliminarProducto from './ModalEliminarProducto';
import { migrarProductosAlNuevoPrecio } from './migrarProductos';

const AdminCatalogo = ({
  productos, nuevoProducto, setNuevoProducto, idEdicion, imagenArchivo, setImagenArchivo, subiendoImg,
  guardarProducto, editarProducto, cancelarEdicion, toggleActivo,
  productoAEliminar, setProductoAEliminar, eliminando, confirmarEliminacion,
}) => {
  const [migrando, setMigrando] = useState(false);
  const [mensajeMigracion, setMensajeMigracion] = useState('');

  const ejecutarMigracion = async () => {
    if (!confirm('¿Estás seguro de actualizar TODOS los productos al nuevo sistema de precios (S/ 18 por 1/4 kg)?\n\nEsto modificará:\n- precioReferencial → "18"\n- peso → "Variable por pedido"\n\nRevisa la consola del navegador para ver los detalles.')) {
      return;
    }

    setMigrando(true);
    setMensajeMigracion('Migrando productos...');
    
    try {
      const resultado = await migrarProductosAlNuevoPrecio();
      if (resultado.success) {
        setMensajeMigracion(`✅ ${resultado.mensaje}`);
        // Recargar la página para ver los cambios
        setTimeout(() => window.location.reload(), 2000);
      } else {
        setMensajeMigracion(`❌ ${resultado.mensaje}`);
      }
    } catch (error) {
      console.error('Error en migración:', error);
      setMensajeMigracion('❌ Error al migrar productos');
    } finally {
      setMigrando(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Botón de migración */}
      <div className="bg-cafe-mostaza/10 border-l-4 border-cafe-mostaza rounded-md p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-cafe-espresso mb-1">Actualización del sistema de precios</h4>
            <p className="text-sm text-cafe-tostado">Migra todos los productos al nuevo sistema: S/ 18 por 1/4 kg (incrementos de 0.25 kg). Revisa la consola del navegador para ver los detalles.</p>
            {mensajeMigracion && <p className="text-sm font-bold mt-2 text-cafe-hoja">{mensajeMigracion}</p>}
          </div>
          <button
            onClick={ejecutarMigracion}
            disabled={migrando}
            className="shrink-0 bg-cafe-mostaza hover:bg-cafe-cereza text-cafe-espresso font-bold py-2 px-6 rounded-sm disabled:bg-cafe-kraft disabled:cursor-not-allowed transition-colors"
          >
            {migrando ? 'Migrando...' : 'Migrar Productos'}
          </button>
        </div>
      </div>

      <div className="bg-cafe-leche rounded-md shadow-sm border border-cafe-espresso/10 p-5 md:p-8">
        <h3 className="font-bold text-2xl text-cafe-espresso mb-6">{idEdicion ? 'Editar Producto' : 'Registrar Nuevo Producto'}</h3>

      <form onSubmit={guardarProducto} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-cafe-tostado uppercase mb-1">Variedad</label>
          <select className="w-full bg-cafe-crema border border-cafe-espresso/15 p-3 rounded-sm focus:ring-2 focus:ring-cafe-hoja outline-none" value={nuevoProducto.nombre} onChange={e => setNuevoProducto({...nuevoProducto, nombre: e.target.value})}>
            {/* Un producto antiguo de una variedad retirada conserva su nombre al editarse */}
            {(VARIEDADES_CAFE.includes(nuevoProducto.nombre) ? VARIEDADES_CAFE : [nuevoProducto.nombre, ...VARIEDADES_CAFE]).map(variedad => <option key={variedad}>{variedad}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-cafe-tostado uppercase mb-1">Precio por 1/4 kg (S/)</label>
          <div className="flex items-center gap-2">
            <span className="text-cafe-tostado font-semibold">S/</span>
            <input 
              type="number" 
              step="0.01"
              min="0"
              required
              className="w-full bg-cafe-crema border border-cafe-espresso/15 p-3 rounded-sm focus:ring-2 focus:ring-cafe-hoja outline-none" 
              value={nuevoProducto.precioReferencial}
              onChange={e => setNuevoProducto({...nuevoProducto, precioReferencial: e.target.value})}
              placeholder="18.00"
            />
          </div>
          <p className="text-xs text-cafe-tostado/60 mt-1">Precio base recomendado: S/ 18 por 1/4 kg (S/ 72 por kg)</p>
        </div>
        <div>
          <label className="block text-xs font-bold text-cafe-tostado uppercase mb-1">Tipo</label>
          <select className="w-full bg-cafe-crema border border-cafe-espresso/15 p-3 rounded-sm outline-none" value={nuevoProducto.tipo} onChange={e => setNuevoProducto(ajustarPresentacion({...nuevoProducto, tipo: e.target.value}))}><option>Tostado</option><option>Verde</option></select>
        </div>
        <div>
          <label className="block text-xs font-bold text-cafe-tostado uppercase mb-1">Presentación</label>
          <select className="w-full bg-cafe-crema border border-cafe-espresso/15 p-3 rounded-sm outline-none" value={nuevoProducto.presentacion} onChange={e => setNuevoProducto({...nuevoProducto, presentacion: e.target.value})}>
            {presentacionesDisponibles(nuevoProducto).map(presentacion => <option key={presentacion}>{presentacion}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-bold text-cafe-tostado uppercase mb-1">Descripción</label>
          <input type="text" required className="w-full bg-cafe-crema border border-cafe-espresso/15 p-3 rounded-sm outline-none" value={nuevoProducto.descripcion} onChange={e => setNuevoProducto({...nuevoProducto, descripcion: e.target.value})}/>
        </div>

        <div className="md:col-span-2 bg-cafe-leche border border-cafe-espresso/15 p-4 rounded-sm mt-2">
          <label className="block text-xs font-bold text-cafe-tostado uppercase mb-2">Imagen del Producto (se optimiza automáticamente)</label>
          <input type="file" accept="image/*" onChange={(e) => setImagenArchivo(e.target.files[0])} className="w-full text-sm text-cafe-tostado/80 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-cafe-hoja/10 file:text-cafe-hoja hover:file:bg-green-100 transition" />
          {nuevoProducto.imagenUrl && !imagenArchivo && <p className="text-xs text-cafe-cereza mt-2 font-bold">Este producto ya tiene una imagen guardada.</p>}
        </div>

        <div className="md:col-span-2 mt-4 flex gap-4">
          <button type="submit" disabled={subiendoImg} className="bg-cafe-hoja text-white font-bold py-3 px-8 rounded-sm disabled:bg-cafe-kraft">{subiendoImg ? 'Procesando...' : (idEdicion ? 'Actualizar Producto' : 'Registrar Producto')}</button>
          {idEdicion && <button type="button" onClick={cancelarEdicion} className="bg-cafe-arena font-bold py-3 px-8 rounded-sm">Cancelar</button>}
        </div>
      </form>
    </div>

    <div className="bg-cafe-leche rounded-md shadow-sm border border-cafe-espresso/10 overflow-x-auto">
      <table className="w-full text-left min-w-[640px]">
        <thead className="bg-cafe-arena/60 text-xs uppercase text-cafe-tostado/80 font-bold">
          <tr><th className="p-4">Variedad</th><th className="p-4">Tipo / Presentación</th><th className="p-4">Precio</th><th className="p-4 text-center">Acciones</th></tr>
        </thead>
        <tbody className="divide-y divide-cafe-espresso/10">
          {productos.map(prod => (
            <tr key={prod.id} className="hover:bg-cafe-crema">
              <td className="p-4 font-bold"><div className="flex items-center gap-3">
                {prod.imagenUrl ? <img src={prod.imagenUrl} alt={prod.nombre} className="w-10 h-10 object-cover rounded-full shadow-sm" /> : <div className="w-10 h-10 bg-cafe-arena rounded-full flex items-center justify-center text-xs text-cafe-tostado/80 shadow-sm">N/A</div>}
                {prod.nombre}
              </div></td>
              <td className="p-4 text-sm text-cafe-tostado">{prod.tipo} - {prod.presentacion}</td>
              <td className="p-4 text-cafe-tostado">
                <div className="font-bold">S/ {parseFloat(prod.precioReferencial || 18).toFixed(2)} / 1/4 kg</div>
                <div className="text-xs text-cafe-tostado/70">S/ {(parseFloat(prod.precioReferencial || 18) * 4).toFixed(2)} / kg</div>
              </td>
              <td className="p-4"><div className="flex justify-center gap-2">
                <button onClick={() => editarProducto(prod)} className="px-4 py-1 text-xs font-bold rounded-full bg-cafe-arena text-cafe-tostado">Editar</button>
                <button onClick={() => toggleActivo(prod.id, prod.activo)} className={`px-4 py-1 text-xs font-bold rounded-full ${prod.activo ? 'bg-cafe-hoja/15 text-cafe-hoja' : 'bg-red-100 text-red-700'}`}>{prod.activo ? 'Activo' : 'Inactivo'}</button>
                <button onClick={() => setProductoAEliminar(prod)} className="px-4 py-1 text-xs font-bold rounded-full border border-red-200 text-red-600 hover:bg-red-50">Eliminar</button>
              </div></td>
            </tr>
          ))}
            {productos.length === 0 && <tr><td colSpan="4" className="p-8 text-center text-cafe-tostado/70 italic">No hay productos registrados.</td></tr>}
        </tbody>
      </table>
    </div>

    {productoAEliminar && (
      <ModalEliminarProducto
        key={productoAEliminar.id}
        producto={productoAEliminar}
        eliminando={eliminando}
        onConfirmar={confirmarEliminacion}
        onCancelar={() => setProductoAEliminar(null)}
      />
    )}
  </div>
  );
};

export default AdminCatalogo;
