import { presentacionesDisponibles } from './solicitud';

// Precio base por 1/4 kg (0.25 kg)
const PRECIO_CUARTO_KG = 18;
const INCREMENTO_KG = 0.25;

// Modal para elegir presentación y cantidad antes de agregar al pedido
// Ahora el mínimo es 1/4 kg con incrementos de 1/4 kg
const ConfiguradorProducto = ({ productoConfig, setProductoConfig, onSubmit }) => {
  const cantidadKg = productoConfig.cantidad || INCREMENTO_KG;
  const precioUnitario = PRECIO_CUARTO_KG;
  const precioTotal = (cantidadKg / INCREMENTO_KG) * precioUnitario;

  const incrementar = () => {
    setProductoConfig({
      ...productoConfig, 
      cantidad: cantidadKg + INCREMENTO_KG
    });
  };

  const decrementar = () => {
    if (cantidadKg > INCREMENTO_KG) {
      setProductoConfig({
        ...productoConfig, 
        cantidad: cantidadKg - INCREMENTO_KG
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-cafe-espresso/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-cafe-leche rounded-md p-8 max-w-sm w-full relative shadow-xl border-t-8 border-cafe-hoja">
        <button onClick={() => setProductoConfig(null)} className="absolute top-6 right-6 text-cafe-tostado/70 hover:text-cafe-espresso text-2xl leading-none">&times;</button>
        <h3 className="font-titulo text-2xl font-semibold text-cafe-espresso mb-4">{productoConfig.nombre}</h3>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-cafe-tostado uppercase mb-1">Presentación</label>
            <select className="w-full bg-cafe-crema border p-3 rounded-sm outline-none" value={productoConfig.presentacionElegida} onChange={e => setProductoConfig({...productoConfig, presentacionElegida: e.target.value})}>
              {presentacionesDisponibles(productoConfig).map(presentacion => <option key={presentacion}>{presentacion}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-cafe-tostado uppercase mb-2">Cantidad (kg)</label>
            <div className="flex items-center gap-4">
              <button 
                type="button"
                onClick={decrementar}
                disabled={cantidadKg <= INCREMENTO_KG}
                className="w-12 h-12 bg-cafe-hoja text-white text-2xl font-bold rounded-sm disabled:bg-cafe-kraft disabled:cursor-not-allowed hover:bg-cafe-selva transition-colors flex items-center justify-center"
              >
                &minus;
              </button>
              <div className="flex-1 text-center">
                <p className="text-3xl font-titulo font-bold text-cafe-espresso tabular-nums">{cantidadKg.toFixed(2)}</p>
                <p className="text-xs text-cafe-tostado uppercase mt-1">kilogramos</p>
              </div>
              <button 
                type="button"
                onClick={incrementar}
                className="w-12 h-12 bg-cafe-hoja text-white text-2xl font-bold rounded-sm hover:bg-cafe-selva transition-colors flex items-center justify-center"
              >
                +
              </button>
            </div>
            <p className="text-xs text-cafe-tostado/70 mt-2 text-center">Mínimo 1/4 kg, incrementos de 1/4 kg</p>
          </div>
          <div className="bg-cafe-arena/40 rounded-sm p-4 border border-cafe-espresso/10">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-cafe-tostado">Precio por 1/4 kg:</span>
              <span className="font-bold text-cafe-espresso">S/ {precioUnitario.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-cafe-espresso/10">
              <span className="text-sm font-bold text-cafe-tostado uppercase">Subtotal:</span>
              <span className="text-2xl font-titulo font-bold text-cafe-hoja">S/ {precioTotal.toFixed(2)}</span>
            </div>
          </div>
          <button type="submit" className="w-full bg-cafe-hoja text-white font-bold py-3 rounded-sm hover:bg-cafe-selva transition-colors">Añadir al Carrito</button>
        </form>
      </div>
    </div>
  );
};

export default ConfiguradorProducto;
