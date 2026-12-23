/** Solo los dígitos de un número que puede traer espacios, guiones o `+`. */
function digitosDe(numero: string): string {
  const digitos = numero.replace(/\D/g, '');
  if (!digitos) throw new Error(`Número de WhatsApp sin dígitos: "${numero}".`);
  return digitos;
}

/** Enlace `wa.me` con el mensaje ya escrito. */
export function enlaceWhatsApp(numero: string, mensaje: string): string {
  return `https://wa.me/${digitosDe(numero)}?text=${encodeURIComponent(mensaje)}`;
}

/** Enlace `tel:` en formato internacional, para llamar desde un teléfono. */
export function enlaceTelefono(numero: string): string {
  return `tel:+${digitosDe(numero)}`;
}
