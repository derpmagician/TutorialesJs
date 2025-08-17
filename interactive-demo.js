/**
 * Demo Interactivo Principal para Intl API
 * 
 * Este archivo contiene únicamente las funciones que NO están modularizadas
 * en otros archivos específicos del proyecto.
 * 
 */

// Función auxiliar para verificar estado de APIs temporales
function updateTemporalStatus() {
  const temporalStatus = document.getElementById('temporal-status');
  if (!temporalStatus) return;
  
  const temporalSupport = typeof Temporal !== 'undefined';
  const status = temporalSupport ? '✅ Disponible' : '❌ No disponible';
  const color = temporalSupport ? 'green' : 'red';
  
  temporalStatus.innerHTML = `
    <strong>Temporal API:</strong> 
    <span style="color: ${color};">${status}</span>
  `;
  
  if (!temporalSupport) {
    temporalStatus.innerHTML += `
      <br><small>Nota: Temporal API aún está en desarrollo. 
      Usa Chrome Canary con --enable-experimental-temporal para probar.</small>
    `;
  }
}

// Inicializar funciones cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
  
  // Verificar estado de APIs experimentales
  updateTemporalStatus();
  
  // Nota: Los demos individuales se inicializan en sus archivos específicos
  // Este archivo ya no contiene funciones de demo duplicadas
  
  console.log('🚀 Interactive Demo Manager cargado');
});
