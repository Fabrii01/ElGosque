/**
 * Función auxiliar para migrar productos al nuevo sistema de precios
 * Se ejecuta desde el panel de admin donde ya hay autenticación
 */

import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase';

export async function migrarProductosAlNuevoPrecio() {
  console.log('🔄 Iniciando migración de productos...\n');

  try {
    // Obtener todos los productos
    const querySnapshot = await getDocs(collection(db, 'productos'));
    const productos = querySnapshot.docs.map(d => ({ id: d.id, ...d.data() }));

    console.log(`📦 Productos encontrados: ${productos.length}\n`);

    if (productos.length === 0) {
      console.log('⚠️  No hay productos para migrar.');
      return { success: true, mensaje: 'No hay productos para migrar' };
    }

    // Mostrar productos antes de migrar
    console.log('📋 Estado ANTES de la migración:');
    productos.forEach(p => {
      console.log(`   - ${p.nombre}: tipo=${p.tipo}, precio=${p.precioReferencial}, peso=${p.peso}`);
    });
    console.log('');

    // Actualizar cada producto
    let actualizados = 0;
    const errores = [];

    for (const producto of productos) {
      try {
        const docRef = doc(db, 'productos', producto.id);
        
        // Corregir el tipo de "Especial El Gosque" si está marcado como Verde
        const tipoCorregido = producto.nombre === 'Especial El Gosque' ? 'Tostado' : producto.tipo;
        
        // Corregir presentación según el tipo
        let presentacionCorregida = producto.presentacion;
        if (tipoCorregido === 'Verde' && producto.presentacion === 'Molido') {
          presentacionCorregida = 'En grano';
        }
        
        await updateDoc(docRef, {
          tipo: tipoCorregido,
          presentacion: presentacionCorregida,
          precioReferencial: '18',
          peso: 'Variable por pedido'
        });
        actualizados++;
        console.log(`✅ Actualizado: ${producto.nombre} (tipo: ${tipoCorregido})`);
      } catch (error) {
        console.error(`❌ Error al actualizar ${producto.nombre}:`, error);
        errores.push({ producto: producto.nombre, error: error.message });
      }
    }

    console.log(`\n✨ Migración completada: ${actualizados} de ${productos.length} productos actualizados\n`);

    if (errores.length > 0) {
      console.log('⚠️  Errores encontrados:');
      errores.forEach(e => console.log(`   - ${e.producto}: ${e.error}`));
    }

    // Verificar cambios
    const querySnapshotDespues = await getDocs(collection(db, 'productos'));
    const productosDespues = querySnapshotDespues.docs.map(d => ({ id: d.id, ...d.data() }));

    console.log('\n📋 Estado DESPUÉS de la migración:');
    productosDespues.forEach(p => {
      console.log(`   - ${p.nombre}: tipo=${p.tipo}, precio=${p.precioReferencial}, peso=${p.peso}, presentacion=${p.presentacion}`);
    });

    return {
      success: errores.length === 0,
      mensaje: `${actualizados} productos actualizados`,
      errores
    };

  } catch (error) {
    console.error('❌ Error durante la migración:', error);
    return {
      success: false,
      mensaje: 'Error al ejecutar la migración',
      error: error.message
    };
  }
}
