// Direcciones de Google Maps para el mapa del pie, a partir de lo que se busca (sitio.mapa.consulta). La interfaz va en español.
// El embed público (`output=embed`) no necesita clave; si Google lo retira, solo cambia esta función.

/** Dirección del iframe con el mapa integrado, centrado en la consulta. */
export function urlMapaIntegrado(consulta: string, zoom = 16): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(consulta)}&z=${zoom}&hl=es&output=embed`;
}
