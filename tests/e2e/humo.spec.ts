import { expect, test, type Page } from '@playwright/test';
import sharp from 'sharp';

// Prueba de humo del sitio construido. Se ejecuta en teléfono (390 px) y escritorio (1440 px).
// Los nombres y cantidades corresponden a las obras cargadas en `src/content/obras/`.

const OBRAS = 21; // obras en la grilla (los lotes de Bosque Golf van dentro del condominio)
const CASAS = 7;
const EDIFICIOS = 3;
const COMERCIAL = 7;
const COLEGIOS = ['Colegio Charles School', 'Colegio Ecole Noel', 'Colegio Jean Jacques', 'Colegio Zoltan Dienes'];
const PRIMERA_OBRA = { slug: 'bosque-golf-el-condominio', nombre: 'Bosque Golf, El Condominio' };
const SEGUNDA_OBRA = { slug: 'edificio-central-trafico-alameda', nombre: 'Edificio Central Tráfico Alameda' };
const ULTIMA_OBRA = { slug: 'colegio-zoltan-dienes', nombre: 'Colegio Zoltan Dienes' };
// Lotes del álbum del condominio, en su orden, y la carpeta con sus fotos generales, que va al final.
const LOTES = [1, 2, 3, 4, 5].map((n) => ({ slug: `bosque-golf-lote-${n}`, nombre: `Bosque Golf, Lote ${n}` }));
const FOTOS_GENERALES = { slug: 'bosque-golf-fotos-generales', nombre: 'Fotos generales del condominio', fotos: 22 };
// Sin la foto movida (`18/05`), que salió del sitio con las fotografías rescatadas.
const LA_SERENA = { slug: 'oficinas-urbana-la-serena', fotos: 10 };
const ALBUM = [...LOTES, FOTOS_GENERALES];
const REGION_ALBUM = `Obras de ${PRIMERA_OBRA.nombre}`;
// Fotos de la portada, en su orden, por el nombre de su obra (su texto alternativo). Elegidas en diciembre de 2026
// entre las fotos del catálogo.
const PORTADA = [
  'Bosque Golf, El Condominio',
  'Bosque Golf, Lote 4',
  'Casa en El San Cristóbal',
  'Colegio Jean Jacques',
  'Laboratorios Tecnolab',
];
const LAMINAS = PORTADA.length;
const LAMINA_1 = PORTADA[0]!;
const INTEGRANTES = ['Pablo A. Bueno Orellana', 'Teresa Y. Valdivia Ponce', 'Bruno A. Bueno Valdivia'];
const NOMBRE_OFICINA = 'Bueno Valdivia Arquitectos';
const TELEFONO = '+56 9 9979 4109';
const WHATSAPP = 'https://wa.me/56999794109';
const CORREO = 'buenovaldivia@gmail.com';
const FACEBOOK = 'https://www.facebook.com/p/Bueno-Valdivia-Arquitectos-100063503113082/';

const laminaActiva = (page: Page) => page.locator('[data-lamina][data-activa] img');
/** Deja visible solo la lámina `i`, con su foto cargada aunque estuviera aplazada. */
const mostrarLamina = async (page: Page, i: number) => {
  await page.evaluate((i) => {
    document.querySelectorAll<HTMLElement>('[data-lamina]').forEach((l, j) => {
      l.style.transition = 'none'; // sin fundido: la lámina queda visible al instante
      l.toggleAttribute('data-activa', j === i);
      l.querySelectorAll('[data-srcset]').forEach((f) => f.setAttribute('srcset', f.getAttribute('data-srcset')!));
      l.querySelectorAll('[data-src]').forEach((f) => f.setAttribute('src', f.getAttribute('data-src')!));
    });
  }, i);
  // Descargada, decodificada y pintada (dos cuadros) antes de mirar la pantalla.
  await page.evaluate(async (i) => {
    const img = document.querySelectorAll<HTMLImageElement>('[data-lamina] img')[i]!;
    img.loading = 'eager';
    await img.decode();
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  }, i);
};
/** Luminancia relativa (WCAG) de un color sRGB de 0 a 255. */
const luminancia = (r: number, g: number, b: number) => {
  const lin = (c: number) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};
const lamina = (page: Page, i: number) => page.locator('[data-lamina]').nth(i);
const menu = (page: Page) => page.locator('#menu');
const abrirMenu = (page: Page) => page.getByRole('button', { name: 'Menú' }).click();
const tarjetasVisibles = (page: Page) => page.locator('.grilla li:visible');

async function sinDesbordeHorizontal(page: Page) {
  const { ancho, visible } = await page.evaluate(() => ({
    ancho: document.documentElement.scrollWidth,
    visible: document.documentElement.clientWidth,
  }));
  expect(ancho, 'la página no debe desplazarse en horizontal').toBeLessThanOrEqual(visible);
}

test.describe('inicio', () => {
  test('las obras con portada elegida la muestran en su tarjeta', async ({ page }) => {
    // Elegidas por el usuario (diciembre de 2026); el Lote 3 está en el álbum del condominio.
    const archivoDe = (tarjeta: ReturnType<Page['locator']>) =>
      tarjeta.locator('img').getAttribute('src').then((src) => src!.split('/').pop()!.split('.')[0]);
    await page.goto('/');
    for (const [slug, foto] of [
      ['casa-santo-domingo', 'foto-02'],
      ['casa-foresta-zapallar', 'foto-10'],
      ['oficinas-urbana-la-serena', 'foto-02'],
    ]) {
      expect(await archivoDe(page.locator(`.grilla a[href="/obras/${slug}/"]`)), slug).toBe(foto);
    }
    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    const lote3 = page.getByRole('region', { name: REGION_ALBUM }).locator('a[href="/obras/bosque-golf-lote-3/"]');
    expect(await archivoDe(lote3), 'bosque-golf-lote-3').toBe('foto-09');
  });

  test('muestra la portada con el nombre de la oficina y la grilla completa', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(NOMBRE_OFICINA);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Bueno Valdivia\s*Arquitectos/i);
    await expect(laminaActiva(page)).toHaveAttribute('alt', LAMINA_1);
    await expect(page.locator('[data-portada]')).toBeInViewport();
    const portada = (await page.locator('[data-portada]').boundingBox())!;
    expect(portada.height).toBeGreaterThanOrEqual((page.viewportSize()!.height * 0.95));
    await expect(tarjetasVisibles(page)).toHaveCount(OBRAS);
    await expect(page.locator('.grilla li').first()).toContainText(PRIMERA_OBRA.nombre);
    await sinDesbordeHorizontal(page);
  });

  test('el nombre va en dos tamaños y bajo él, más pequeños, los integrantes', async ({ page, isMobile }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: NOMBRE_OFICINA, exact: true })).toBeVisible();
    const integrantes = page.locator('[data-portada] .integrantes li');
    await expect(integrantes).toHaveText(INTEGRANTES.map((n) => new RegExp(n.replace('.', '\\.'))));
    await expect(page.getByRole('heading', { level: 1 })).not.toContainText(/Pablo|Teresa|Bruno/i);

    const tamano = (selector: string) => page.locator(selector).evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
    const [nombre, sub, integrante] = [await tamano('[data-portada] h1'), await tamano('[data-portada] h1 .sub'), await tamano('[data-portada] .integrantes')];
    expect(nombre).toBeLessThanOrEqual(64);
    expect(sub).toBeLessThan(nombre);
    expect(integrante).toBeLessThan(sub);

    // Solo "BUENO VALDIVIA" va en mayúsculas.
    await expect(page.locator('[data-portada] h1')).toHaveCSS('text-transform', 'uppercase');
    await expect(page.locator('[data-portada] h1 .sub')).toHaveCSS('text-transform', 'none');
    await expect(page.locator('[data-portada] h1 .sub')).toHaveText('Arquitectos');
    await expect(page.locator('[data-portada] .integrantes')).toHaveCSS('text-transform', 'none');

    const caja = (selector: string) => page.locator(selector).boundingBox().then((c) => c!);
    const [titulo, lista, portada, bajar] = [
      await caja('[data-portada] h1'),
      await caja('[data-portada] .integrantes'),
      await caja('[data-portada]'),
      await caja('[data-portada] .bajar'),
    ];
    expect(lista.y, 'los integrantes van bajo el nombre').toBeGreaterThanOrEqual(titulo.y + titulo.height);
    expect(portada.y + portada.height - (lista.y + lista.height), 'cerca del borde inferior').toBeLessThanOrEqual(120);
    expect(bajar.y, 'sin tapar la flecha').toBeGreaterThanOrEqual(lista.y + lista.height);
    if (!isMobile) {
      const ys = await integrantes.evaluateAll((lis) => lis.map((li) => Math.round(li.getBoundingClientRect().top)));
      expect(new Set(ys).size, 'los tres en una sola línea').toBe(1);
      await expect(integrantes.nth(1)).toContainText(/–\s*Teresa/);
    }
    await sinDesbordeHorizontal(page);
  });

  test('la grilla muestra el condominio y ninguna de sus carpetas', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.grilla')).toContainText(PRIMERA_OBRA.nombre);
    for (const lote of ALBUM) {
      await expect(page.locator(`.grilla a[href="/obras/${lote.slug}/"]`)).toHaveCount(0);
    }
  });

  test('la portada muestra las fotos elegidas por el cliente, en orden', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-lamina] img')).toHaveCount(LAMINAS);
    expect(await page.locator('[data-lamina] img').evaluateAll((imgs) => imgs.map((img) => img.getAttribute('alt')))).toEqual(PORTADA);
  });

  test('la portada no tiene botones, contador ni enlace a una obra', async ({ page }) => {
    await page.goto('/');
    const portada = page.locator('[data-portada]');
    await expect(portada.getByRole('button')).toHaveCount(0);
    await expect(portada.getByText(/\d\d \/ \d\d/)).toHaveCount(0);
    await expect(portada.locator('a[href^="/obras/"]')).toHaveCount(0);
  });

  test('la portada avanza sola cada 5 segundos, da la vuelta y el título no cambia', async ({ page }) => {
    await page.clock.install();
    await page.goto('/');
    const titulo = await page.getByRole('heading', { level: 1 }).innerText();
    await page.clock.runFor(4900);
    await expect(laminaActiva(page)).toHaveAttribute('alt', LAMINA_1);
    await page.clock.runFor(200);
    await expect(laminaActiva(page)).not.toHaveAttribute('alt', LAMINA_1);
    await expect(page.locator('[data-lamina][data-activa]')).toHaveCount(1);
    expect(await page.getByRole('heading', { level: 1 }).innerText()).toBe(titulo);

    await page.clock.runFor(5000 * (LAMINAS - 1));
    await expect(laminaActiva(page)).toHaveAttribute('alt', LAMINA_1);
  });

  test('cada foto de la portada cubre toda la portada, sin deformarse ni acercarse', async ({ page }) => {
    await page.clock.install();
    await page.goto('/');
    const portada = (await page.locator('[data-portada]').boundingBox())!;
    for (let i = 0; i < LAMINAS; i++) {
      const img = lamina(page, i).locator('img');
      // cover recorta sin deformar: la caja del img es la portada entera y la foto se escala por igual en ambos ejes.
      await expect(img).toHaveCSS('object-fit', 'cover');
      await expect(img).toHaveCSS('transform', 'none');
      await expect(img).toHaveCSS('animation-name', 'none');
      const caja = (await img.boundingBox())!;
      expect(Math.abs(caja.x - portada.x)).toBeLessThanOrEqual(1);
      expect(Math.abs(caja.y - portada.y)).toBeLessThanOrEqual(1);
      expect(Math.abs(caja.width - portada.width)).toBeLessThanOrEqual(1);
      expect(Math.abs(caja.height - portada.height)).toBeLessThanOrEqual(1);
    }
    await sinDesbordeHorizontal(page);
  });

  for (const caso of [
    { nombre: 'teléfono 390 × 844 a densidad 3', viewport: { width: 390, height: 844 }, densidad: 3, laMasAncha: true },
    { nombre: 'notebook 1440 × 900 a densidad 2', viewport: { width: 1440, height: 900 }, densidad: 2, laMasAncha: true },
    { nombre: 'monitor 1920 × 1080 a densidad 1', viewport: { width: 1920, height: 1080 }, densidad: 1, laMasAncha: false },
  ]) {
    test(`la primera foto de la portada se descarga con resolución suficiente: ${caso.nombre}`, async ({ browser, baseURL }, info) => {
      test.skip(info.project.name !== 'escritorio', 'cada caso fija su propia pantalla: basta con correrlo una vez');
      const contexto = await browser.newContext({ baseURL, viewport: caso.viewport, deviceScaleFactor: caso.densidad });
      const page = await contexto.newPage();
      await page.goto('/');
      const { real, anchos } = await page.locator('[data-lamina] img').first().evaluate(async (img: HTMLImageElement) => {
        await img.decode();
        // Píxeles reales del archivo elegido (naturalWidth del img viene corregido por el descriptor del srcset).
        const crudo = new Image();
        crudo.src = img.currentSrc;
        await crudo.decode();
        const srcset = img.parentElement!.querySelector('source[type="image/avif"]')!.getAttribute('srcset')!;
        return { real: crudo.naturalWidth, anchos: srcset.split(',').map((c) => Number(c.trim().split(/\s+/)[1]!.replace('w', ''))) };
      });
      const masAncha = Math.max(...anchos);
      if (caso.laMasAncha) expect(real, 'la versión más ancha').toBe(masAncha);
      // La más chica que cubre los 1920 px de pantalla, y no una más ancha.
      else expect(real, 'la menor que basta').toBe(Math.min(...anchos.filter((a) => a >= 1920)));
      await contexto.close();
    });
  }

  test('cada foto de la portada conserva su zona al recortarse', async ({ page }) => {
    await page.goto('/');
    // Lote 4 conserva su lado izquierdo (src/config/portada.ts); Tecnolab, sin entrada, el centro.
    await expect(lamina(page, 1).locator('img')).toHaveCSS('object-position', '18% 50%');
    await expect(lamina(page, 4).locator('img')).toHaveCSS('object-position', '50% 50%');
  });

  test('los integrantes se leen sobre cada foto de la portada (contraste 4,5:1)', async ({ page }) => {
    await page.goto('/');
    const integrantes = page.locator('[data-portada] .integrantes');
    const [r, g, b] = (await integrantes.evaluate((e) => getComputedStyle(e).color)).match(/\d+/g)!.map(Number);
    const texto = luminancia(r!, g!, b!);
    const zona = (await integrantes.boundingBox())!;
    for (let i = 0; i < LAMINAS; i++) {
      await mostrarLamina(page, i);
      // Se mide el fondo sin el texto: el 2 % más claro de lo que queda detrás de los integrantes.
      await integrantes.evaluate((e) => (e.style.visibility = 'hidden'));
      const { data, info } = await sharp(await page.screenshot({ clip: zona, animations: 'disabled' }))
        .raw()
        .toBuffer({ resolveWithObject: true });
      await integrantes.evaluate((e) => (e.style.visibility = ''));
      const fondos: number[] = [];
      for (let p = 0; p < data.length; p += info.channels) fondos.push(luminancia(data[p]!, data[p + 1]!, data[p + 2]!));
      fondos.sort((a, b) => a - b);
      const fondo = fondos[Math.floor(fondos.length * 0.98)]!;
      expect((texto + 0.05) / (fondo + 0.05), PORTADA[i]).toBeGreaterThanOrEqual(4.5);
    }
  });

  test('el nombre y los integrantes no se mueven al cambiar de foto', async ({ page }) => {
    await page.clock.install();
    await page.goto('/');
    const marca = () =>
      page.evaluate(() =>
        ['h1', '.integrantes'].map((s) => document.querySelector(`[data-portada] ${s}`)!.getBoundingClientRect().toJSON()),
      );
    const inicio = await marca();
    await page.clock.runFor(7000);
    await expect(laminaActiva(page)).not.toHaveAttribute('alt', LAMINA_1);
    expect(await marca()).toEqual(inicio);
  });

  test('la portada se detiene con la pestaña oculta', async ({ page }) => {
    await page.clock.install();
    await page.goto('/');
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { value: true, configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await page.clock.runFor(12000);
    await expect(laminaActiva(page)).toHaveAttribute('alt', LAMINA_1);
  });

  test('con movimiento reducido la portada no avanza ni hace fundido', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.clock.install();
    await page.goto('/');
    await page.clock.runFor(13000);
    await expect(laminaActiva(page)).toHaveAttribute('alt', LAMINA_1);
    await expect(page.locator('[data-lamina]').first()).toHaveCSS('transition-duration', '0s');
    await expect(laminaActiva(page)).toHaveCSS('transform', 'none');
  });

  test('solo la primera foto de la portada se pide con prioridad; las demás esperan su turno', async ({ page }) => {
    await page.goto('/');
    const primera = page.locator('[data-lamina] img').first();
    await expect(primera).toHaveAttribute('loading', 'eager');
    await expect(primera).toHaveAttribute('fetchpriority', 'high');
    // Al abrir se activan la primera y la siguiente; las demás siguen aplazadas.
    await expect(page.locator('[data-lamina] img[data-src]')).toHaveCount(LAMINAS - 2);
    await expect(page.locator('.grilla img').first()).toHaveAttribute('loading', 'lazy');
  });

  test('los filtros muestran las obras de cada categoría', async ({ page }) => {
    await page.goto('/');
    const filtro = (nombre: string) => page.getByRole('button', { name: nombre, exact: true });
    await expect(filtro('Todas')).toHaveAttribute('aria-pressed', 'true');

    await page.locator('[data-filtros]').scrollIntoViewIfNeeded();
    const desplazamiento = await page.evaluate(() => window.scrollY);

    await filtro('Casas').click();
    await expect(tarjetasVisibles(page)).toHaveCount(CASAS);
    await expect(filtro('Casas')).toHaveAttribute('aria-pressed', 'true');
    await expect(filtro('Todas')).toHaveAttribute('aria-pressed', 'false');
    expect(await page.evaluate(() => window.scrollY)).toBe(desplazamiento);
    expect(new URL(page.url()).pathname).toBe('/');

    await filtro('Edificios').click();
    await expect(tarjetasVisibles(page)).toHaveCount(EDIFICIOS);

    await filtro('Comercial').click();
    await expect(tarjetasVisibles(page)).toHaveCount(COMERCIAL);
    await expect(page.locator('.grilla li:visible', { hasText: 'Centro de Diálisis' })).toHaveCount(2);
    await expect(filtro('Comercial')).toHaveAttribute('aria-pressed', 'true');

    await filtro('Colegios').click();
    await expect(tarjetasVisibles(page)).toHaveCount(COLEGIOS.length);
    for (const colegio of COLEGIOS) await expect(page.locator('.grilla li:visible', { hasText: colegio })).toHaveCount(1);
    await expect(filtro('Colegios')).toHaveAttribute('aria-pressed', 'true');

    await filtro('Todas').click();
    await expect(tarjetasVisibles(page)).toHaveCount(OBRAS);
  });

  test('sin scripts se ven la primera foto, el menú y todas las obras', async ({ browser, baseURL }) => {
    const contexto = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await contexto.newPage();
    await page.goto('/');
    await expect(laminaActiva(page)).toHaveAttribute('src', /\.webp$/);
    await expect(laminaActiva(page), 'la foto queda fija y cubre la portada').toHaveCSS('object-fit', 'cover');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(tarjetasVisibles(page)).toHaveCount(OBRAS);
    await expect(page.locator('[data-filtros]')).toHaveCSS('visibility', 'hidden');
    await abrirMenu(page);
    await expect(menu(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu(page)).toBeHidden();
    await contexto.close();
  });
});

test.describe('quiénes somos', () => {
  const seccion = (page: Page) => page.getByRole('region', { name: 'Quiénes somos' });
  const centroX = async (page: Page, selector: string) => {
    const caja = (await page.locator(selector).first().boundingBox())!;
    return caja.x + caja.width / 2;
  };

  test('la sección va entre la portada y la grilla, sin rótulo visible y sin datos de contacto', async ({ page }) => {
    await page.goto('/');
    await expect(seccion(page)).toHaveAttribute('id', 'quienes-somos');
    // El título existe para lectores de pantalla, pero no se ve.
    await expect(seccion(page).getByRole('heading', { name: 'Quiénes somos' })).toHaveClass(/solo-lectores/);
    const titulo = (await seccion(page).getByRole('heading', { name: 'Quiénes somos' }).boundingBox())!;
    expect(titulo.width * titulo.height, 'el título no ocupa espacio visible').toBeLessThanOrEqual(1);

    await expect(seccion(page).locator('.destacada')).toHaveText(
      'Cada proyecto comienza con una conversación sobre el lugar y las personas que lo van a habitar.',
    );
    await expect(seccion(page).locator('.texto')).toContainText('diseña viviendas, oficinas y establecimientos educacionales');
    for (const ausente of ['Comandante Whiteside', CORREO, TELEFONO]) {
      await expect(seccion(page), `sin «${ausente}»`).not.toContainText(ausente);
    }

    const [portada, caja, filtros] = [
      (await page.locator('[data-portada]').boundingBox())!,
      (await seccion(page).boundingBox())!,
      (await page.locator('[data-filtros]').boundingBox())!,
    ];
    expect(caja.y).toBeGreaterThanOrEqual(portada.y + portada.height);
    expect(filtros.y).toBeGreaterThanOrEqual(caja.y + caja.height);
    await sinDesbordeHorizontal(page);
  });

  test('frase y texto en una columna centrada, la frase al menos 1,5 veces el texto', async ({ page }) => {
    await page.goto('/');
    const centro = page.viewportSize()!.width / 2;
    for (const selector of ['#quienes-somos .destacada', '#quienes-somos .texto', '#quienes-somos .datos']) {
      expect(Math.abs((await centroX(page, selector)) - centro), `${selector} centrado`).toBeLessThan(2);
    }
    await expect(page.locator('#quienes-somos .texto')).toHaveCSS('text-align', 'center');
    const [frase, texto] = [
      (await page.locator('#quienes-somos .destacada').boundingBox())!,
      (await page.locator('#quienes-somos .texto').boundingBox())!,
    ];
    expect(texto.y, 'el texto va bajo la frase').toBeGreaterThanOrEqual(frase.y + frase.height);
    const tamano = (selector: string) => page.locator(selector).first().evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
    expect(await tamano('#quienes-somos .destacada')).toBeGreaterThanOrEqual(1.5 * (await tamano('#quienes-somos .texto p')));
    await sinDesbordeHorizontal(page);
  });

  test('cada dato se dice una sola vez, en los datos clave', async ({ page }) => {
    await page.goto('/');
    const contenido = await seccion(page).innerText();
    for (const dato of ['1994', '1993', '2024', 'Revisores', 'Primera Categoría']) {
      expect(contenido.split(new RegExp(dato, 'i')).length - 1, `«${dato}» una sola vez`).toBe(1);
      await expect(seccion(page).locator('.datos')).toContainText(new RegExp(dato, 'i'));
    }
    expect(contenido, 'la universidad solo como logo').not.toMatch(/Universidad de Chile/i);
  });

  test('tres datos clave como lista: «Diseñando desde» sobre 1994 y el logo de la Universidad de Chile', async ({ page, isMobile }) => {
    await page.goto('/');
    const datos = seccion(page).getByRole('listitem');
    await expect(datos).toHaveCount(3);
    // Lo que anuncia un lector de pantalla, en orden.
    expect(await datos.evaluateAll((lis) => lis.map((li) => li.textContent!.replace(/\s+/g, ' ').trim() || ''))).toEqual([
      expect.stringMatching(/^Diseñando desde\s*1994$/i),
      expect.stringMatching(/^Titulados en 1993 y 2024$/i),
      expect.stringMatching(/^Revisores\s*de Primera Categoría$/i),
    ]);
    const [leyenda, anio] = [
      (await datos.nth(0).locator('.leyenda').boundingBox())!,
      (await datos.nth(0).locator('.cifra').boundingBox())!,
    ];
    expect(anio.y, '«Diseñando desde» va arriba de 1994').toBeGreaterThanOrEqual(leyenda.y + leyenda.height);

    const logo = datos.nth(1).getByRole('img', { name: 'Universidad de Chile' });
    await expect(logo).toBeVisible();
    const src = new URL((await logo.getAttribute('src'))!, page.url());
    expect(src.origin, 'servido desde el propio sitio').toBe(new URL(page.url()).origin);
    expect(src.pathname).toMatch(/universidad-de-chile.*\.svg$/);
    const [cajaLogo, leyendaLogo] = [(await logo.boundingBox())!, (await datos.nth(1).locator('.leyenda').boundingBox())!];
    expect(leyendaLogo.y, 'la leyenda va bajo el logo').toBeGreaterThanOrEqual(cajaLogo.y + cajaLogo.height);
    expect(cajaLogo.width / cajaLogo.height, 'sin deformar').toBeCloseTo(960 / 560, 1);

    const cajas = await datos.evaluateAll((lis) => lis.map((li) => li.getBoundingClientRect().toJSON() as DOMRect));
    for (const [i, caja] of cajas.entries()) {
      await expect(datos.nth(i)).toHaveCSS('align-items', 'center');
      expect(caja.width).toBeGreaterThan(0);
    }
    if (isMobile) {
      expect(cajas[1]!.y).toBeGreaterThanOrEqual(cajas[0]!.y + cajas[0]!.height - 1);
      expect(cajas[2]!.y).toBeGreaterThanOrEqual(cajas[1]!.y + cajas[1]!.height - 1);
    } else {
      expect(new Set(cajas.map((c) => Math.round(c.y))).size, 'una sola fila').toBe(1);
      await expect(datos.nth(1)).toHaveCSS('border-left-style', 'solid');
    }
    await sinDesbordeHorizontal(page);
  });

  test('/#quienes-somos abre en la sección', async ({ page }) => {
    await page.goto('/#quienes-somos');
    await expect(page.locator('#quienes-somos .destacada')).toBeInViewport();
  });
});

test.describe('cabecera y menú', () => {
  test('en el inicio el logo y el menú van sobre la foto, sin fondo propio', async ({ page }) => {
    await page.goto('/');
    const cabecera = page.locator('.cabecera');
    await expect(cabecera).toHaveCSS('position', 'absolute');
    const portada = (await page.locator('[data-portada]').boundingBox())!;
    const caja = (await cabecera.boundingBox())!;
    expect(caja.y).toBeGreaterThanOrEqual(portada.y);
    expect(caja.y + caja.height).toBeLessThanOrEqual(portada.y + portada.height);
  });

  test('el logo va a la izquierda, más grande, y el menú a la derecha', async ({ page, isMobile }) => {
    const margen = isMobile ? 20 : 48;
    for (const ruta of ['/', `/obras/${PRIMERA_OBRA.slug}/`]) {
      await page.goto(ruta);
      const logo = (await page.locator('.cabecera .logo img').boundingBox())!;
      expect(Math.abs(logo.x - margen), 'el logo se alinea con el margen izquierdo').toBeLessThan(1);
      expect(logo.height).toBe(isMobile ? 52 : 64);
      const boton = (await page.getByRole('button', { name: 'Menú' }).boundingBox())!;
      const ancho = page.viewportSize()!.width;
      expect(Math.abs(boton.x + boton.width - (ancho - margen)), 'el menú se alinea con el margen derecho').toBeLessThan(1);
    }
  });

  test('en una ficha y en el 404 la cabecera conserva el fondo azul', async ({ page }) => {
    for (const ruta of [`/obras/${PRIMERA_OBRA.slug}/`, '/no-existe/']) {
      await page.goto(ruta);
      await expect(page.locator('.cabecera')).toHaveCSS('background-color', 'rgb(13, 24, 40)');
      await expect(page.getByRole('button', { name: 'Menú' })).toBeVisible();
    }
  });

  test('"Contacto" del menú baja al pie y cierra el menú', async ({ page }) => {
    await page.goto('/');
    await abrirMenu(page);
    await menu(page).getByRole('link', { name: 'Contacto' }).click();
    await expect(page).toHaveURL('/#contacto');
    await expect(menu(page)).toBeHidden();
    await expect(page.locator('#contacto .nombre')).toBeInViewport();
  });

  test('el menú empieza por "Quiénes somos", seguido de "Obras" y "Contacto"', async ({ page }) => {
    await page.goto('/');
    await abrirMenu(page);
    await expect(menu(page).getByRole('link')).toHaveText(['Quiénes somos', 'Obras', 'Contacto', 'Facebook'], {
      ignoreCase: true,
    });
  });

  test('"Quiénes somos" del menú lleva a la sección del inicio, también desde una ficha', async ({ page }) => {
    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    await abrirMenu(page);
    await menu(page).getByRole('link', { name: 'Quiénes somos' }).click();
    await expect(page).toHaveURL('/#quienes-somos');
    await expect(page.getByRole('region', { name: 'Quiénes somos' })).toBeInViewport();
  });

  test('"Obras" del menú lleva a la grilla, también desde una ficha', async ({ page }) => {
    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    await abrirMenu(page);
    await menu(page).getByRole('link', { name: 'Obras' }).click();
    await expect(page).toHaveURL('/#obras');
    await expect(page.locator('#obras')).toBeInViewport();
  });

  test('el menú lista Facebook, se abre con teclado y se cierra con Escape devolviendo el foco', async ({ page }) => {
    await page.goto('/');
    const boton = page.getByRole('button', { name: 'Menú' });
    await boton.focus();
    await page.keyboard.press('Enter');
    await expect(menu(page)).toBeVisible();
    await expect(menu(page).getByRole('link', { name: 'Facebook' })).toHaveAttribute('href', FACEBOOK);
    await expect(menu(page).getByRole('link', { name: /instagram/i })).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(menu(page)).toBeHidden();
    await expect(boton).toBeFocused();
  });
});

test.describe('ficha de obra', () => {
  test('se llega desde la grilla al condominio, con su texto y sus seis carpetas en lugar de fotos', async ({ page }) => {
    await page.goto('/');
    await page.locator('.grilla a').first().click();
    await expect(page).toHaveURL(`/obras/${PRIMERA_OBRA.slug}/`);
    await expect(page).toHaveTitle(`${PRIMERA_OBRA.nombre} · Bueno Valdivia Arquitectos`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(PRIMERA_OBRA.nombre);
    await expect(page.locator('.bajada')).toHaveText('5 casas diseñadas en Marbella, Complejo Turístico Marbella, Quinta Región');
    await expect(page.locator('.fotos'), 'sin fotos apiladas').toHaveCount(0);
    await expect(page.getByRole('region', { name: REGION_ALBUM }).locator('li')).toHaveCount(ALBUM.length);
    await sinDesbordeHorizontal(page);
  });

  test('una ficha muestra todas sus fotos en orden, sin repetir', async ({ page }) => {
    await page.goto(`/obras/${FOTOS_GENERALES.slug}/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(FOTOS_GENERALES.nombre);
    await expect(page.locator('.bajada')).toHaveText('Complejo Turístico Marbella, Quinta Región');
    const fotos = page.locator('.fotos img');
    await expect(fotos).toHaveCount(FOTOS_GENERALES.fotos);
    const archivos = await fotos.evaluateAll((imgs) => imgs.map((img) => img.getAttribute('src')!.split('/').pop()!.split('.')[0]!));
    // El orden de la ficha es el de los nombres: foto-01, foto-02…
    expect(archivos).toEqual(Array.from({ length: FOTOS_GENERALES.fotos }, (_, i) => `foto-${String(i + 1).padStart(2, '0')}`));
    const fuentes = await fotos.evaluateAll((imgs) => imgs.map((img) => img.getAttribute('src')));
    expect(new Set(fuentes).size, 'ninguna foto se repite en la ficha').toBe(fuentes.length);
    for (const foto of await fotos.all()) {
      await expect(foto).toHaveAttribute('alt', FOTOS_GENERALES.nombre);
      await expect(foto).toHaveAttribute('width', /\d+/);
      await expect(foto).toHaveAttribute('height', /\d+/);
    }
    await sinDesbordeHorizontal(page);

    // Una obra que perdió una foto sigue numerada sin huecos.
    await page.goto(`/obras/${LA_SERENA.slug}/`);
    const deLaSerena = await page.locator('.fotos img').evaluateAll((imgs) => imgs.map((img) => img.getAttribute('src')!.split('/').pop()!.split('.')[0]!));
    expect(deLaSerena).toEqual(Array.from({ length: LA_SERENA.fotos }, (_, i) => `foto-${String(i + 1).padStart(2, '0')}`));
  });

  test('bajo el título va el texto de la obra o, si no tiene, su ubicación', async ({ page }) => {
    const casos = [
      ['edificio-panamericana', 'Ubicado en Los Leones 1071, comuna de Providencia, 386 m² construidos'],
      ['casa-punta-del-lacho', 'Vivienda unifamiliar ubicada en Los Corsarios 462, comuna de El Tabo, 128 m² construidos'],
      ['bosque-golf-lote-3', 'Complejo Turístico Marbella, Quinta Región'],
    ] as const;
    for (const [slug, texto] of casos) {
      await page.goto(`/obras/${slug}/`);
      await expect(page.locator('.ficha > .encabezado .bajada')).toHaveText(texto);
      await expect(page.locator('.ficha > .encabezado .bajada')).toHaveCSS('text-transform', 'none');
    }
  });

  test('las fotos van de a dos por fila sobre 1080 px y en una sola columna por debajo', async ({ page, isMobile }) => {
    await page.goto(`/obras/${FOTOS_GENERALES.slug}/`);
    const fotos = page.locator('.fotos picture');
    const [primera, segunda] = [(await fotos.nth(0).boundingBox())!, (await fotos.nth(1).boundingBox())!];
    if (isMobile) {
      expect(segunda.y, 'en teléfono la segunda va debajo').toBeGreaterThanOrEqual(primera.y + primera.height);
    } else {
      expect(segunda.y, 'en escritorio comparten fila').toBe(primera.y);
      expect(segunda.x, 'la segunda va a la derecha').toBeGreaterThan(primera.x + primera.width);
    }
    await sinDesbordeHorizontal(page);

    await page.setViewportSize({ width: 1080, height: 900 });
    const [a, b] = [(await fotos.nth(0).boundingBox())!, (await fotos.nth(1).boundingBox())!];
    expect(b.y, 'a 1080 px sigue la columna única').toBeGreaterThanOrEqual(a.y + a.height);
  });

  test('en escritorio las dos fotos de cada fila tienen la misma altura, sin recortes ni ampliarse', async ({ page, isMobile }) => {
    test.skip(isMobile, 'en teléfono van en una sola columna');
    for (const slug of ['casa-los-muermos', 'edificio-central-trafico-alameda', 'oficinas-urbana-la-serena']) {
      await page.goto(`/obras/${slug}/`);
      const filas = await page.locator('.fotos .fila').evaluateAll((filas) =>
        filas.map((fila) =>
          [...fila.querySelectorAll('img')].map((img) => {
            const caja = img.getBoundingClientRect();
            return { y: caja.top, alto: caja.height, ancho: caja.width, natural: img.naturalWidth || Number(img.getAttribute('width')) };
          }),
        ),
      );
      for (const fila of filas) {
        for (const foto of fila) {
          expect(foto.ancho, `${slug}: sin ampliarse`).toBeLessThanOrEqual(foto.natural + 1);
        }
        if (fila.length < 2) continue;
        const [a, b] = fila as [(typeof fila)[0], (typeof fila)[0]];
        expect(Math.abs(a.alto - b.alto), `${slug}: misma altura`).toBeLessThan(1.5);
        expect(Math.abs(a.y - b.y), `${slug}: bordes alineados`).toBeLessThan(1.5);
      }
    }
    // En Colegio Ecole Noel las dos primeras fotos, verticales, comparten fila.
    await page.goto('/obras/colegio-ecole-noel/');
    const proporciones = await page.locator('.fotos .fila').evaluateAll((filas) =>
      filas.map((fila) => [...fila.querySelectorAll('img')].map((img) => img.getBoundingClientRect().width / img.getBoundingClientRect().height)),
    );
    expect(proporciones.some((fila) => fila.length === 2 && fila.every((p) => p < 1)), 'las verticales juntas').toBe(true);
  });

  test('las fotos se cargan de forma diferida y en AVIF al llegar a ellas', async ({ page }) => {
    await page.goto(`/obras/${FOTOS_GENERALES.slug}/`);
    // Cuánto se adelanta cada navegador es cosa suya; aquí se comprueba que todas quedan diferidas.
    for (const foto of await page.locator('.fotos img').all()) {
      await expect(foto).toHaveAttribute('loading', 'lazy');
    }
    const ultima = page.locator('.fotos img').last();
    await ultima.scrollIntoViewIfNeeded();
    await expect.poll(() => ultima.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    expect(await ultima.evaluate((img: HTMLImageElement) => img.currentSrc)).toMatch(/\.avif$/);
  });

  test('"Siguiente obra" recorre el catálogo y vuelve al inicio desde la última', async ({ page }) => {
    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    await page.locator('.siguiente').click();
    await expect(page).toHaveURL(`/obras/${SEGUNDA_OBRA.slug}/`);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);

    await page.goto(`/obras/${ULTIMA_OBRA.slug}/`);
    await expect(page.locator('.siguiente')).toContainText(PRIMERA_OBRA.nombre);
    await page.locator('.siguiente').click();
    await expect(page).toHaveURL(`/obras/${PRIMERA_OBRA.slug}/`);
  });

  test('el recorrido de "Siguiente obra" pasa por toda la grilla y por ningún lote', async ({ page }) => {
    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    const visitadas = [PRIMERA_OBRA.slug];
    for (let i = 0; i < OBRAS; i++) {
      await page.locator('.siguiente').click();
      visitadas.push(new URL(page.url()).pathname.split('/')[2]!);
    }
    expect(visitadas.at(-1), 'vuelve a la primera').toBe(PRIMERA_OBRA.slug);
    expect(new Set(visitadas).size).toBe(OBRAS);
    expect(visitadas.some((slug) => ALBUM.some((o) => o.slug === slug))).toBe(false);
  });

  test('la ficha del condominio lista sus seis carpetas en orden, bajo el título, y enlaza a cada una', async ({ page }) => {
    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    const album = page.getByRole('region', { name: REGION_ALBUM });
    const tarjetas = album.locator('li');
    await expect(tarjetas).toHaveCount(ALBUM.length);
    for (const [i, obra] of ALBUM.entries()) {
      await expect(tarjetas.nth(i)).toContainText(obra.nombre);
    }
    await expect(page.getByText('Lotes', { exact: true }), 'sin el rótulo "Lotes"').toHaveCount(0);
    // El bloque va entre el encabezado y "Siguiente obra".
    const [encabezado, bloque, siguiente] = [
      (await page.locator('.ficha > .encabezado').boundingBox())!,
      (await album.boundingBox())!,
      (await page.locator('.siguiente').boundingBox())!,
    ];
    expect(bloque.y).toBeGreaterThanOrEqual(encabezado.y + encabezado.height);
    expect(siguiente.y).toBeGreaterThanOrEqual(bloque.y + bloque.height);
    await sinDesbordeHorizontal(page);

    await album.getByRole('link', { name: LOTES[3]!.nombre }).click();
    await expect(page).toHaveURL(`/obras/${LOTES[3]!.slug}/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(LOTES[3]!.nombre);
    await expect(page.locator('.fotos img').first()).toBeVisible();

    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    await album.getByRole('link', { name: FOTOS_GENERALES.nombre }).click();
    await expect(page).toHaveURL(`/obras/${FOTOS_GENERALES.slug}/`);
    await expect(page.getByRole('link', { name: `← ${PRIMERA_OBRA.nombre}` })).toBeVisible();
  });

  test('la tarjeta del condominio en la grilla usa la portada de sus fotos generales', async ({ page }) => {
    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    const portadaGenerales = await page
      .getByRole('region', { name: REGION_ALBUM })
      .locator('li', { hasText: FOTOS_GENERALES.nombre })
      .locator('img')
      .getAttribute('src');
    await page.goto('/');
    expect(await page.locator(`.grilla a[href="/obras/${PRIMERA_OBRA.slug}/"] img`).first().getAttribute('src')).toBe(portadaGenerales);
  });

  test('las carpetas del condominio van en 2 columnas en teléfono y 3 en escritorio', async ({ page, isMobile }) => {
    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    const tarjetas = page.locator('.album li');
    const ys = await tarjetas.evaluateAll((lis) => lis.map((li) => Math.round(li.getBoundingClientRect().top)));
    expect(ys.filter((y) => y === ys[0]).length).toBe(isMobile ? 2 : 3);
  });

  test('una ficha sin álbum no muestra el bloque de carpetas', async ({ page }) => {
    await page.goto('/obras/pub-los-amigos/');
    await expect(page.locator('.album')).toHaveCount(0);
    await expect(page.getByRole('region', { name: /^Obras de / })).toHaveCount(0);
  });

  test('un lote vuelve a su condominio y "Siguiente obra" recorre solo las carpetas del álbum', async ({ page }) => {
    await page.goto(`/obras/${LOTES[0]!.slug}/`);
    await expect(page.getByRole('link', { name: '← Obras' })).toHaveCount(0);
    await expect(page.locator('.siguiente')).toContainText(LOTES[1]!.nombre);

    await page.goto(`/obras/${LOTES.at(-1)!.slug}/`);
    await expect(page.locator('.siguiente')).toContainText(FOTOS_GENERALES.nombre);
    await page.goto(`/obras/${FOTOS_GENERALES.slug}/`);
    await expect(page.locator('.siguiente')).toContainText(LOTES[0]!.nombre);

    await page.getByRole('link', { name: `← ${PRIMERA_OBRA.nombre}` }).click();
    await expect(page).toHaveURL(`/obras/${PRIMERA_OBRA.slug}/`);
  });

  test('el título de la ficha mide como máximo 64 px y un nombre largo cabe en dos líneas', async ({ page }) => {
    for (const slug of [SEGUNDA_OBRA.slug, 'centro-dialisis-pudahuel-sur', 'oficinas-bodegas-cueto', 'oficinas-urbana-la-serena']) {
      await page.goto(`/obras/${slug}/`);
      await page.evaluate(() => document.fonts.ready);
      const titulo = page.getByRole('heading', { level: 1 });
      const { tamano, alto, linea } = await titulo.evaluate((e) => {
        const estilo = getComputedStyle(e);
        return { tamano: parseFloat(estilo.fontSize), alto: e.getBoundingClientRect().height, linea: parseFloat(estilo.lineHeight) };
      });
      expect(tamano, slug).toBeLessThanOrEqual(64);
      expect(Math.round(alto / linea), slug).toBeLessThanOrEqual(2);
    }
  });

  test('las obras renombradas por el cliente tienen su nombre y dirección nuevos', async ({ page }) => {
    for (const [slug, nombre] of [
      ['casa-marbella', 'Casa en Marbella'],
      ['colegio-jean-jacques', 'Colegio Jean Jacques'],
    ]) {
      await page.goto(`/obras/${slug}/`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(nombre!);
    }
    await page.goto('/');
    await expect(page.locator('body')).not.toContainText(/Ries|Jeaques/);
    for (const antigua of ['/obras/casa-ries-marbella/', '/obras/colegio-jean-jeaques/']) {
      const respuesta = await page.goto(antigua);
      expect(respuesta!.status(), antigua).toBe(404);
    }
  });

  test('"← Obras" vuelve al inicio', async ({ page }) => {
    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    await page.getByRole('link', { name: '← Obras' }).click();
    await expect(page).toHaveURL('/');
  });

  test('el botón de WhatsApp nombra la obra', async ({ page }) => {
    await page.goto(`/obras/${ULTIMA_OBRA.slug}/`);
    const boton = page.getByRole('link', { name: 'Consultar por WhatsApp' });
    await expect(boton).toHaveAttribute('target', '_blank');
    await expect(boton.locator('svg[aria-hidden="true"]')).toHaveCount(1);
    const enlace = new URL((await boton.getAttribute('href'))!);
    expect(enlace.origin + enlace.pathname).toBe(WHATSAPP);
    expect(enlace.searchParams.get('text')).toBe(
      `Hola, vi el proyecto ${ULTIMA_OBRA.nombre} en su portafolio y me gustaría conversar.`,
    );
  });
});

test.describe('contacto', () => {
  for (const ruta of ['/', `/obras/${PRIMERA_OBRA.slug}/`]) {
    test(`el pie de ${ruta} tiene WhatsApp, número y Facebook, sin Instagram`, async ({ page }) => {
      await page.goto(ruta);
      const pie = page.locator('#contacto');
      await expect(pie).toContainText('Bueno Valdivia');
      await expect(pie).toContainText(TELEFONO);
      await expect(pie.getByRole('link', { name: CORREO })).toHaveAttribute('href', `mailto:${CORREO}`);
      await expect(pie).toContainText('Chile · Más de 30 años');
      await expect(page.locator('form')).toHaveCount(0);

      const boton = pie.getByRole('link', { name: 'Escribir por WhatsApp' });
      await expect(boton).toHaveAttribute('target', '_blank');
      const enlace = new URL((await boton.getAttribute('href'))!);
      expect(enlace.origin + enlace.pathname).toBe(WHATSAPP);
      expect(enlace.searchParams.get('text')).toBe('Hola, vi su portafolio y me gustaría conversar sobre un proyecto.');
      await expect(boton.locator('svg[aria-hidden="true"]')).toHaveCount(1);

      const facebook = pie.getByRole('link', { name: 'Facebook', exact: true });
      await expect(facebook).toHaveAttribute('href', FACEBOOK);
      await expect(facebook).toHaveAttribute('target', '_blank');
      await expect(facebook).toHaveAttribute('rel', 'noopener');
      await expect(facebook.locator('svg[aria-hidden="true"]')).toBeVisible();
      await expect(page.locator('a[href*="instagram"]')).toHaveCount(0);
      await expect(pie).not.toContainText(/instagram/i);
    });

    test(`la marca del pie de ${ruta} se ve más grande`, async ({ page, isMobile }) => {
      await page.goto(ruta);
      const marca = page.locator('#contacto .cierre img');
      const caja = await marca.boundingBox();
      expect(caja!.height).toBe(isMobile ? 40 : 48);
      await sinDesbordeHorizontal(page);
    });

    test(`"Contacto" en la cabecera de ${ruta} baja al pie sin cambiar de página`, async ({ page }) => {
      await page.goto(ruta);
      await abrirMenu(page);
      await menu(page).getByRole('link', { name: 'Contacto' }).click();
      await expect(page).toHaveURL(`${ruta}#contacto`);
      await expect(page.locator('#contacto .nombre')).toBeInViewport();
    });
  }

  test('el pie deja explícitos la dirección, el correo y el teléfono de la oficina', async ({ page }) => {
    for (const ruta of ['/', `/obras/${PRIMERA_OBRA.slug}/`]) {
      await page.goto(ruta);
      const datos = page.locator('#contacto .columnas');
      await expect(datos).toContainText('Comandante Whiteside 4903, oficina 402, San Miguel, Santiago');
      await expect(datos.getByRole('link', { name: CORREO })).toHaveAttribute('href', `mailto:${CORREO}`);
      await expect(datos).toContainText(TELEFONO);
    }
  });

  const columnasDelPie = ['Oficina', 'Contacto'];
  const columna = (page: Page, nombre: string) => page.locator('#contacto').getByRole('region', { name: nombre, exact: true });

  test('el pie lleva el nombre centrado arriba y tres columnas centradas, con encabezados accesibles', async ({ page }) => {
    for (const ruta of ['/', `/obras/${PRIMERA_OBRA.slug}/`]) {
      await page.goto(ruta);
      const centro = page.viewportSize()!.width / 2;
      const centroDe = async (selector: string) => {
        const caja = (await page.locator(selector).first().boundingBox())!;
        return caja.x + caja.width / 2;
      };
      for (const selector of ['#contacto .nombre', '#contacto .integrantes', '#contacto .columnas']) {
        expect(Math.abs((await centroDe(selector)) - centro), `${ruta} ${selector} centrado`).toBeLessThan(2);
      }
      // Contenido centrado en cada columna.
      for (const nombre of columnasDelPie) {
        const caja = (await columna(page, nombre).boundingBox())!;
        const titulo = (await columna(page, nombre).getByRole('heading', { level: 3 }).boundingBox())!;
        expect(Math.abs(titulo.x + titulo.width / 2 - (caja.x + caja.width / 2)), `${nombre} centrado en su columna`).toBeLessThan(2);
      }
      // «Contacto» como título de la sección (oculto) y los tres de las columnas.
      await expect(page.locator('#contacto').getByRole('heading', { level: 2, name: 'Contacto' })).toHaveClass(/solo-lectores/);
      await expect(page.locator('#contacto').getByRole('heading', { level: 3 })).toHaveText(columnasDelPie);
      await expect(page.locator('#contacto').getByRole('heading', { name: 'Redes' }), 'sin columna «Redes»').toHaveCount(0);
      await sinDesbordeHorizontal(page);
    }
  });

  test('las dos columnas: en fila, del mismo ancho y simétricas en escritorio, apiladas en teléfono, con su contenido', async ({ page, isMobile }) => {
    for (const ruta of ['/', `/obras/${PRIMERA_OBRA.slug}/`]) {
      await page.goto(ruta);
      const [oficinaCaja, contactoCaja] = await Promise.all(
        columnasDelPie.map(async (nombre) => (await columna(page, nombre).boundingBox())!),
      );
      if (isMobile) {
        expect(contactoCaja!.y, `${ruta}: Contacto bajo Oficina`).toBeGreaterThanOrEqual(oficinaCaja!.y + oficinaCaja!.height - 1);
      } else {
        expect(Math.round(contactoCaja!.y), `${ruta}: una fila`).toBe(Math.round(oficinaCaja!.y));
        expect(oficinaCaja!.x).toBeLessThan(contactoCaja!.x);
        expect(Math.abs(contactoCaja!.width - oficinaCaja!.width), `${ruta}: mismo ancho`).toBeLessThan(2);
        await expect(columna(page, 'Contacto')).toHaveCSS('border-left-style', 'solid');
        // La línea que separa las columnas cae bajo el centro del nombre.
        const nombre = (await page.locator('#contacto .nombre').boundingBox())!;
        expect(Math.abs(contactoCaja!.x - (nombre.x + nombre.width / 2)), `${ruta}: línea en el eje`).toBeLessThan(2);
      }

      const oficina = columna(page, 'Oficina');
      await expect(oficina).toContainText('Comandante Whiteside 4903, oficina 402, San Miguel, Santiago');
      await expect(oficina.locator('iframe')).toHaveCount(1);
      const contacto = columna(page, 'Contacto');
      await expect(contacto.getByRole('link', { name: CORREO })).toBeVisible();
      await expect(contacto).toContainText(TELEFONO);
      await expect(contacto.getByRole('link', { name: 'Escribir por WhatsApp' })).toBeVisible();
      await expect(contacto.locator('.redes'), `${ruta}: sin redes en «Contacto»`).toHaveCount(0);
      // Un dato por línea, sin separadores.
      const [correo, numero] = [(await contacto.locator('.correo').boundingBox())!, (await contacto.locator('.numero').boundingBox())!];
      expect(numero.y).toBeGreaterThanOrEqual(correo.y + correo.height - 1);
      await expect(page.locator('#contacto address').first()).not.toContainText('·');
      await expect(page.locator('#contacto address').nth(1)).not.toContainText('·');
    }
  });

  test('las columnas quedan equilibradas: rótulos alineados y contenido centrado frente a frente', async ({ page, isMobile }) => {
    test.skip(isMobile, 'en teléfono van una bajo otra');
    for (const ruta of ['/', `/obras/${PRIMERA_OBRA.slug}/`]) {
      await page.goto(ruta);
      const medidas = await page.locator('#contacto .columna').evaluateAll((columnas) =>
        columnas.map((columna) => {
          const titulo = columna.querySelector('h3')!.getBoundingClientRect();
          const cajas = [...columna.querySelector('.contenido')!.children].map((e) => e.getBoundingClientRect());
          const arriba = Math.min(...cajas.map((c) => c.top));
          const abajo = Math.max(...cajas.map((c) => c.bottom));
          return { titulo: titulo.top, centro: (arriba + abajo) / 2 };
        }),
      );
      const [oficina, contacto] = medidas as [(typeof medidas)[0], (typeof medidas)[0]];
      expect(Math.abs(oficina.titulo - contacto.titulo), `${ruta}: rótulos alineados`).toBeLessThan(2);
      expect(Math.abs(oficina.centro - contacto.centro), `${ruta}: contenido centrado`).toBeLessThan(4);
    }
  });

  test('el cierre lleva la marca, Facebook y el lema: en fila con Facebook en el eje en escritorio, apilados en teléfono', async ({ page, isMobile }) => {
    for (const ruta of ['/', `/obras/${PRIMERA_OBRA.slug}/`]) {
      await page.goto(ruta);
      const cierre = page.locator('#contacto .cierre');
      const [marca, facebook, lema] = await Promise.all(
        [cierre.locator('img'), cierre.getByRole('link', { name: 'Facebook', exact: true }), cierre.getByText('Chile · Más de 30 años')].map(
          async (l) => (await l.boundingBox())!,
        ),
      );
      expect(facebook.height, 'Facebook ≥44 px').toBeGreaterThanOrEqual(44);
      const centro = (c: typeof marca) => c.x + c.width / 2;
      const mitad = page.viewportSize()!.width / 2;
      expect(Math.abs(centro(facebook) - mitad), `${ruta}: Facebook en el eje de la página`).toBeLessThan(2);
      if (isMobile) {
        expect(facebook.y, `${ruta}: Facebook bajo la marca`).toBeGreaterThanOrEqual(marca.y + marca.height - 1);
        expect(lema.y, `${ruta}: el lema bajo Facebook`).toBeGreaterThanOrEqual(facebook.y + facebook.height - 1);
        expect(Math.abs(centro(marca) - mitad), `${ruta}: marca centrada`).toBeLessThan(2);
        expect(Math.abs(centro(lema) - mitad), `${ruta}: lema centrado`).toBeLessThan(2);
      } else {
        const medio = (c: typeof marca) => c.y + c.height / 2;
        expect(Math.abs(medio(facebook) - medio(marca)), `${ruta}: en una fila`).toBeLessThan(4);
        expect(Math.abs(medio(lema) - medio(marca)), `${ruta}: en una fila`).toBeLessThan(4);
        expect(marca.x + marca.width, `${ruta}: marca a la izquierda`).toBeLessThan(facebook.x);
        expect(facebook.x + facebook.width, `${ruta}: lema a la derecha`).toBeLessThan(lema.x);
      }
      await sinDesbordeHorizontal(page);
    }
  });

  test('el pie cabe en una pantalla de escritorio', async ({ page, isMobile }) => {
    test.skip(isMobile, 'el límite es para 1440 × 900');
    for (const ruta of ['/', `/obras/${PRIMERA_OBRA.slug}/`]) {
      await page.goto(ruta);
      expect((await page.locator('#contacto').boundingBox())!.height, ruta).toBeLessThanOrEqual(900);
    }
  });

  test('el pie tiene el mapa de Google Maps de la oficina, diferido, y el enlace para abrirlo', async ({ page }) => {
    for (const ruta of ['/', `/obras/${PRIMERA_OBRA.slug}/`]) {
      await page.goto(ruta);
      const mapa = page.locator('#contacto iframe');
      await expect(mapa).toHaveAttribute('title', 'Mapa de la oficina de Bueno Valdivia Arquitectos');
      await expect(mapa).toHaveAttribute('loading', 'lazy');
      if (ruta === '/') await expect(mapa, 'lejos del pie, el mapa aún no se pide').not.toHaveAttribute('src');
      await mapa.scrollIntoViewIfNeeded();
      await expect(mapa, 'al llegar al pie, el mapa se carga').toHaveAttribute('src', /output=embed/);
      const src = new URL((await mapa.getAttribute('src'))!);
      expect(src.hostname).toMatch(/(^|\.)google\.com$/);
      expect(src.searchParams.get('q')).toBe('Comandante Whiteside 4903, San Miguel, Santiago, Chile');

      // Sin enlace aparte: el propio mapa trae «Abrir en Maps».
      await expect(page.locator('#contacto').getByRole('link', { name: 'Abrir en Google Maps' })).toHaveCount(0);
      // Contenido en la columna «Oficina», hasta 380 px de ancho y en 4:3.
      const [cajaMapa, cajaOficina] = [(await mapa.boundingBox())!, (await columna(page, 'Oficina').boundingBox())!];
      expect(cajaMapa.width).toBeLessThanOrEqual(380);
      expect(cajaMapa.x).toBeGreaterThanOrEqual(cajaOficina.x);
      expect(cajaMapa.x + cajaMapa.width).toBeLessThanOrEqual(cajaOficina.x + cajaOficina.width);
      expect(Math.abs(cajaMapa.height - (cajaMapa.width * 3) / 4), '4:3').toBeLessThan(2);
    }
    for (const ancho of [320, 390]) {
      await page.setViewportSize({ width: ancho, height: 800 });
      await page.goto('/');
      const caja = (await page.locator('#contacto iframe').boundingBox())!;
      expect(caja.x, `${ancho} px: dentro del margen`).toBeGreaterThanOrEqual(19);
      expect(caja.x + caja.width).toBeLessThanOrEqual(ancho - 19);
      await sinDesbordeHorizontal(page);
    }
  });

  test('sin scripts el pie muestra el mapa', async ({ browser, baseURL }) => {
    const contexto = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await contexto.newPage();
    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    const visibles = page.locator('#contacto iframe:visible');
    await expect(visibles).toHaveCount(1);
    await expect(visibles).toHaveAttribute('src', /output=embed/);
    await contexto.close();
  });

    test('el nombre del pie tiene los mismos textos y tamaños que el de la portada', async ({ page, isMobile }) => {
    await page.goto('/');
    const medir = (raiz: string) =>
      page.evaluate((raiz) => {
        const q = (s: string) => document.querySelector(`${raiz} ${s}`)!;
        const tam = (s: string) => getComputedStyle(q(s)).fontSize;
        return {
          texto: (q('.nombre') as HTMLElement).innerText.replace(/\s+/g, ' '),
          integrantes: (q('.integrantes') as HTMLElement).innerText.replace(/\s+/g, ' '),
          tamanos: [tam('.nombre'), tam('.nombre .sub'), tam('.integrantes')],
          mayusculas: [getComputedStyle(q('.nombre')).textTransform, getComputedStyle(q('.nombre .sub')).textTransform],
        };
      }, raiz);
    const [portada, pie] = [await medir('[data-portada]'), await medir('#contacto')];
    expect(pie).toEqual(portada);
    // Un solo título principal: el del pie no es un encabezado.
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('#contacto h1, #contacto h2.nombre')).toHaveCount(0);

    if (!isMobile) {
      await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
      const ys = await page
        .locator('#contacto .integrantes li')
        .evaluateAll((lis) => lis.map((li) => Math.round(li.getBoundingClientRect().top)));
      expect(new Set(ys).size, 'los tres integrantes en una línea').toBe(1);
    }
  });
});

test.describe('estructura del sitio', () => {
  test('el logo lleva al inicio y se anuncia con el nombre de la oficina', async ({ page }) => {
    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    await page.getByRole('link', { name: 'Bueno Valdivia Arquitectos' }).click();
    await expect(page).toHaveURL('/');
  });

  for (const ruta of ['/no-existe/', '/obras/no-existe/']) {
    test(`${ruta} muestra la página de no encontrado`, async ({ page }) => {
      const respuesta = await page.goto(ruta);
      expect(respuesta!.status()).toBe(404);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('No encontrada');
      await expect(page.locator('.cabecera')).toBeVisible();
      await expect(page.locator('#contacto')).toBeAttached();
      await page.getByRole('link', { name: '← Ver las obras' }).click();
      await expect(page).toHaveURL('/');
    });
  }

  const DOMINIOS_GOOGLE = /(^|\.)(google\.(com|cl)|gstatic\.com|googleapis\.com|ggpht\.com|googleusercontent\.com)$/;
  const ajenasDe = (page: Page, baseURL: string) => {
    const ajenas: string[] = [];
    page.on('request', (pedido) => {
      const url = new URL(pedido.url());
      if (url.protocol.startsWith('http') && url.origin !== new URL(baseURL).origin) ajenas.push(pedido.url());
    });
    return ajenas;
  };

  test('sin llegar al pie, el inicio no pide nada a terceros', async ({ page, baseURL }) => {
    const ajenas = ajenasDe(page, baseURL!);
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    expect(ajenas).toEqual([]);
  });

  test('al llegar al pie, solo el mapa pide recursos a terceros, y solo a Google', async ({ page, baseURL }) => {
    const ajenas = ajenasDe(page, baseURL!);
    for (const ruta of ['/', `/obras/${PRIMERA_OBRA.slug}/`, '/no-existe/']) {
      await page.goto(ruta);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForLoadState('networkidle');
    }
    expect(ajenas.filter((url) => !DOMINIOS_GOOGLE.test(new URL(url).hostname))).toEqual([]);
  });

  test('la tipografía es Jost, de estilo Futura, en todo el sitio', async ({ page }) => {
    for (const ruta of ['/', `/obras/${PRIMERA_OBRA.slug}/`]) {
      await page.goto(ruta);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.fonts.check('450 40px "Jost Variable"'))).toBe(true);
      for (const selector of ['body', 'h1']) {
        const fuente = await page.locator(selector).first().evaluate((e) => getComputedStyle(e).fontFamily);
        expect(fuente, selector).toMatch(/^"?Jost Variable/);
        expect(fuente, selector).not.toContain('Archivo');
      }
    }
  });

  test('por defecto pide a los buscadores que no indexen', async ({ page, request }) => {
    for (const ruta of ['/', `/obras/${PRIMERA_OBRA.slug}/`]) {
      await page.goto(ruta);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    }
    const robots = await request.get('/robots.txt');
    expect(await robots.text()).toContain('Disallow: /');
  });

  test('la tarjeta al compartir una obra usa su nombre y un JPEG de 1200 × 630', async ({ page, request }) => {
    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    const meta = (propiedad: string) => page.locator(`meta[property="og:${propiedad}"]`).getAttribute('content');
    expect(await meta('title')).toBe(PRIMERA_OBRA.nombre);
    expect(await meta('site_name')).toBe('Bueno Valdivia Arquitectos');

    const imagen = (await meta('image'))!;
    expect(imagen).toMatch(/^https?:\/\/.+\.jpg$/);
    const ruta = new URL(imagen).pathname;
    const respuesta = await request.get(ruta);
    expect(respuesta.headers()['content-type']).toContain('image/jpeg');
    const medidas = await page.evaluate(async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      return [img.naturalWidth, img.naturalHeight];
    }, ruta);
    expect(medidas).toEqual([1200, 630]);
  });

  test('los enlaces de navegación miden al menos 44 px de alto', async ({ page }) => {
    const alto = async (selector: string) => (await page.locator(selector).first().boundingBox())!.height;
    await page.goto('/');
    for (const selector of ['.boton-menu', '.cabecera .logo', '[data-filtro]', '#contacto .redes a']) {
      expect(await alto(selector), selector).toBeGreaterThanOrEqual(44);
    }
    await page.goto(`/obras/${PRIMERA_OBRA.slug}/`);
    for (const selector of ['.volver', '.siguiente', '.consulta a']) {
      expect(await alto(selector), selector).toBeGreaterThanOrEqual(44);
    }
  });

  test('a 320 px de ancho nada desborda', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    for (const ruta of ['/', `/obras/${PRIMERA_OBRA.slug}/`, '/no-existe/']) {
      await page.goto(ruta);
      await sinDesbordeHorizontal(page);
    }
  });
});
