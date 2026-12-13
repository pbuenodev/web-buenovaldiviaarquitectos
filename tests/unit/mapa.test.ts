import { describe, expect, it } from 'vitest';
import { urlMapaIntegrado } from '../../src/lib/mapa';

const CONSULTA = 'Comandante Whiteside 4903, San Miguel, Santiago, Chile';

describe('mapa', () => {
  it('el mapa integrado lleva la consulta codificada, el acercamiento y output=embed', () => {
    const url = new URL(urlMapaIntegrado(CONSULTA));
    expect(url.origin).toBe('https://maps.google.com');
    expect(url.searchParams.get('q')).toBe(CONSULTA);
    expect(url.searchParams.get('z')).toBe('16');
    expect(url.searchParams.get('output')).toBe('embed');
    expect(url.searchParams.get('hl'), 'interfaz en español').toBe('es');
    expect(urlMapaIntegrado(CONSULTA)).toContain('Comandante%20Whiteside%204903%2C%20San%20Miguel');
  });

  it('codifica tildes, eñes y signos', () => {
    const consulta = 'Av. Ñuñoa 1, Peñalolén & Macul';
    const q = urlMapaIntegrado(consulta).split('?q=')[1]!.split('&z=')[0]!;
    expect(q).not.toMatch(/[ ñé&,]/);
    expect(decodeURIComponent(q)).toBe(consulta);
  });
});
