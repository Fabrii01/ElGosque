import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registrarCliente } from './registroService';
import AvisoPrivacidad from './AvisoPrivacidad';
import { LARGO_MINIMO_CONTRASENA, validarRegistro } from './validacionRegistro';

const FormRegistroCliente = () => {
  // Estados para REQ-F02-01
  const [nombre, setNombre] = useState('');
  const [negocio, setNegocio] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [aceptaPrivacidad, setAceptaPrivacidad] = useState(false);

  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const invalido = validarRegistro({ nombre, negocio, ciudad, telefono, password });
    if (invalido) {
      setError(invalido);
      return;
    }
    setError('');
    try {
      await registrarCliente({ nombre, negocio, ciudad, telefono, email, password });
      navigate('/');
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        setError('Este correo ya está registrado. Inicia sesión.');
      } else if (error.code === 'auth/invalid-email') {
        setError('El formato del correo no es válido.');
      } else {
        setError('No se pudo crear la cuenta. Revisa tus datos e inténtalo de nuevo.');
      }
    }
  };

  return (
    <>
      {error && <p className="bg-red-50 text-red-600 p-4 rounded-sm mb-6 text-sm font-medium border border-red-100">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-cafe-tostado uppercase tracking-wide mb-1">Nombre Completo</label>
          <input type="text" className="w-full bg-cafe-crema border border-cafe-espresso/15 p-3 rounded-sm focus:ring-2 focus:ring-cafe-hoja outline-none transition" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-cafe-tostado uppercase tracking-wide mb-1">Negocio</label>
            <input type="text" placeholder="Ej. Cafetería" className="w-full bg-cafe-crema border border-cafe-espresso/15 p-3 rounded-sm focus:ring-2 focus:ring-cafe-hoja outline-none transition" value={negocio} onChange={(e) => setNegocio(e.target.value)} required />
          </div>
          <div>
            <label className="block text-xs font-bold text-cafe-tostado uppercase tracking-wide mb-1">Ciudad</label>
            <input type="text" className="w-full bg-cafe-crema border border-cafe-espresso/15 p-3 rounded-sm focus:ring-2 focus:ring-cafe-hoja outline-none transition" value={ciudad} onChange={(e) => setCiudad(e.target.value)} required />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-cafe-tostado uppercase tracking-wide mb-1">Teléfono</label>
          <input type="tel" inputMode="tel" autoComplete="tel" placeholder="Ej. 987 654 321" className="w-full bg-cafe-crema border border-cafe-espresso/15 p-3 rounded-sm focus:ring-2 focus:ring-cafe-hoja outline-none transition" value={telefono} onChange={(e) => setTelefono(e.target.value)} required />
        </div>
        <div>
          <label className="block text-xs font-bold text-cafe-tostado uppercase tracking-wide mb-1">Correo Electrónico</label>
          <input type="email" className="w-full bg-cafe-crema border border-cafe-espresso/15 p-3 rounded-sm focus:ring-2 focus:ring-cafe-hoja outline-none transition" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="block text-xs font-bold text-cafe-tostado uppercase tracking-wide mb-1">Contraseña</label>
          <div className="relative">
            <input 
              type={mostrarPassword ? "text" : "password"} 
              minLength={LARGO_MINIMO_CONTRASENA} 
              autoComplete="new-password" 
              className="w-full bg-cafe-crema border border-cafe-espresso/15 p-3 pr-12 rounded-sm focus:ring-2 focus:ring-cafe-hoja outline-none transition" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
            <button
              type="button"
              onClick={() => setMostrarPassword(!mostrarPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-cafe-tostado/60 hover:text-cafe-espresso transition"
              aria-label={mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            >
              {mostrarPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg>
              )}
            </button>
          </div>
          <p className="text-xs text-cafe-tostado/80 mt-1">Mínimo {LARGO_MINIMO_CONTRASENA} caracteres. Te enviaremos un correo para verificar tu cuenta.</p>
        </div>

        {/* RN-15: consentimiento para el tratamiento de datos */}
        <AvisoPrivacidad />
        <label className="flex items-start gap-3 text-sm text-cafe-tostado cursor-pointer">
          <input type="checkbox" required className="mt-1 w-4 h-4 accent-gosque-green" checked={aceptaPrivacidad} onChange={(e) => setAceptaPrivacidad(e.target.checked)} />
          <span>He leído el aviso de privacidad y acepto el tratamiento de mis datos para gestionar mis solicitudes y pedidos.</span>
        </label>

        <button type="submit" className="w-full bg-cafe-hoja text-white font-bold py-4 rounded-sm hover:bg-cafe-selva transition shadow-lg shadow-green-900/20 mt-4">
          Registrarme
        </button>
      </form>
    </>
  );
};

export default FormRegistroCliente;
