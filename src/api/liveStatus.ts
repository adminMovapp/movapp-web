// Estado del banner "Estamos en vivo en TikTok" (LiveBanner.astro).
//
// TikTok no tiene una API oficial que diga "esta cuenta está en vivo ahora",
// así que el sitio no lo detecta solo: el aviso lo enciende y lo apaga el
// backend de Movapp, GET https://api.movapp.org/banner, que responde:
//
//    {
//      "success": true,
//      "banner": {
//        "activo": false,                      // CONTROL MAESTRO
//        "url_redireccion": "https://www.tiktok.com/@movappbymann/live",
//        "updated_at": "2026-12-27T15:36:34.823Z"
//      }
//    }
//
// Regla: se muestra solo si banner.activo === true. No hay ventana de
// horario: hay que apagarlo en el backend al terminar la transmisión.
//
// El enlace sale de url_redireccion, pero solo si es una URL https de
// tiktok.com; si falta o viene mal escrita se usa el live del perfil de la
// empresa (URLS.tiktok + "/live"), así el banner nunca queda con un enlace
// roto ni manda a otro sitio.
//
// Todo corre en el servidor (SSR): el banner llega ya en el HTML, sin
// parpadeo ni salto de layout y también sin JavaScript. Si la API tarda o
// falla, no se muestra nada y la página no se frena. Excepción: las páginas
// prerenderizadas (blog, autores) lo consultan desde el navegador, ver
// LiveBannerClient.astro.
import { URLS } from '@utils/config.jsx';
import { readServerEnv } from '@utils/siteLock.ts';

export interface LiveStatus {
   active: boolean;
   url: string;
}

interface BannerApiResponse {
   success?: boolean;
   banner?: {
      activo?: boolean;
      url_redireccion?: string | null;
      updated_at?: string;
   } | null;
}

// Es pública y la misma en todos los entornos, por eso vive en el código.
// LIVE_STATUS_API_URL (opcional) la reemplaza, p. ej. para probar con otro backend.
const DEFAULT_API_URL = 'https://api.movapp.org/banner';
// /live del perfil: TikTok abre directo la transmisión en curso.
export const DEFAULT_LIVE_URL = `${URLS.tiktok.replace(/\/+$/, '')}/live`;

// Corto a propósito: lo consulta Layout.astro en cada página SSR, y una API
// lenta no debe frenar el sitio entero.
const TIMEOUT_MS = 1000;
// Sin caché, a propósito: cada carga de página vuelve a consultar la API, para
// que encender, apagar o cambiar url_redireccion se vea en el siguiente refresh.

export function getApiUrl(): string {
   const runtime = typeof process !== 'undefined' ? process.env.LIVE_STATUS_API_URL : undefined;
   return readServerEnv(runtime, import.meta.env.LIVE_STATUS_API_URL) || DEFAULT_API_URL;
}

async function fetchBanner(apiUrl: string): Promise<BannerApiResponse | null> {
   try {
      const res = await fetch(apiUrl, { cache: 'no-store', signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (!res.ok) throw new Error(`${res.status} ${apiUrl}`);
      return (await res.json()) as BannerApiResponse;
   } catch (err) {
      console.error('[live] No se pudo leer el estado del live de', apiUrl, err);
      return null;
   }
}

function safeLiveUrl(value: unknown): string {
   if (typeof value !== 'string') return DEFAULT_LIVE_URL;
   try {
      const url = new URL(value.trim());
      const isTikTok = url.hostname === 'tiktok.com' || url.hostname.endsWith('.tiktok.com');
      return url.protocol === 'https:' && isTikTok ? url.href : DEFAULT_LIVE_URL;
   } catch {
      return DEFAULT_LIVE_URL;
   }
}

export async function getLiveStatus(): Promise<LiveStatus> {
   const data = await fetchBanner(getApiUrl());
   return {
      active: data?.banner?.activo === true,
      url: safeLiveUrl(data?.banner?.url_redireccion),
   };
}
