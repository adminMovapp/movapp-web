// Estado del banner "Estamos en vivo en TikTok" (LiveBanner.astro).
//
// TikTok no tiene una API oficial que diga "esta cuenta está en vivo ahora",
// así que el sitio no lo detecta solo: el aviso lo enciende el backend de
// Movapp (evaluación técnica del 18-dic-2026). La variable de entorno
// LIVE_STATUS_API_URL trae la URL COMPLETA del endpoint (p. ej.
// https://api-stage.movapp.com.mx/config/live), que responde:
//
//    {
//      "enabled": true,                          // CONTROL MAESTRO True/False
//      "startsAt": "2026-12-23T19:00:00-06:00",  // opcional
//      "endsAt":   "2026-12-23T20:30:00-06:00",  // opcional
//      "title":    "Hoy: cómo frenar el acoso"   // opcional, texto del banner
//    }
//
// Regla: se muestra solo si enabled === true Y, si vienen fechas, la hora
// actual está dentro de la ventana. Con eso Social Media programa el live y
// el aviso aparece y desaparece solo, sin que TI intervenga en cada
// transmisión; "enabled: false" lo apaga pase lo que pase (botón de pánico).
//
// El enlace NO viene de la API: es siempre el perfil de TikTok de la empresa
// (URLS.tiktok en config.jsx), estático a propósito -- nunca queda roto.
//
// Todo corre en el servidor (SSR): el banner llega ya en el HTML, sin
// parpadeo ni salto de layout y también sin JavaScript. Si la variable no
// está, la API tarda o falla, no se muestra nada y la página no se frena.
import { readServerEnv } from '@utils/siteLock.ts';

export interface LiveStatus {
   active: boolean;
   title: string;
}

interface LiveApiResponse {
   enabled?: boolean | string;
   startsAt?: string;
   endsAt?: string;
   title?: string;
}

const OFF: LiveStatus = { active: false, title: '' };
// Corto a propósito: lo consulta Layout.astro en cada página SSR, y una API
// lenta no debe frenar el sitio entero.
const TIMEOUT_MS = 1000;
// Caché en memoria de la instancia de la función SSR. Corto (1 min) para que
// el banner se encienda/apague casi al momento; cachea también los fallos
// (OFF), así una API caída no se reintenta en cada visita.
const CACHE_TTL_MS = 60 * 1000;
let cache: { at: number; data: LiveApiResponse | null } | null = null;

function getApiUrl(): string {
   const runtime = typeof process !== 'undefined' ? process.env.LIVE_STATUS_API_URL : undefined;
   return readServerEnv(runtime, import.meta.env.LIVE_STATUS_API_URL);
}

async function fetchLiveConfig(apiUrl: string): Promise<LiveApiResponse | null> {
   if (cache && Date.now() - cache.at < CACHE_TTL_MS) return cache.data;
   let data: LiveApiResponse | null = null;
   try {
      const res = await fetch(apiUrl, { signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (!res.ok) throw new Error(`${res.status} ${apiUrl}`);
      data = (await res.json()) as LiveApiResponse;
   } catch (err) {
      console.error('[live] No se pudo leer el estado del live de', apiUrl, err);
   }
   cache = { at: Date.now(), data };
   return data;
}

// "Fecha inválida" cuenta como ausente: un typo en el panel no debe dejar el
// banner encendido para siempre ni apagarlo -- solo se ignora esa fecha.
function parseTime(value: string | undefined): number | null {
   if (!value) return null;
   const t = Date.parse(value);
   return Number.isNaN(t) ? null : t;
}

export function isLiveNow(data: LiveApiResponse | null, now = Date.now()): boolean {
   if (!data) return false;
   const enabled = data.enabled === true || String(data.enabled).toLowerCase() === 'true';
   if (!enabled) return false;
   const starts = parseTime(data.startsAt);
   const ends = parseTime(data.endsAt);
   if (starts !== null && now < starts) return false;
   if (ends !== null && now > ends) return false;
   return true;
}

export async function getLiveStatus(): Promise<LiveStatus> {
   const apiUrl = getApiUrl();
   if (!apiUrl) return OFF;
   const data = await fetchLiveConfig(apiUrl);
   if (!isLiveNow(data)) return OFF;
   return { active: true, title: (data?.title ?? '').trim().slice(0, 90) };
}
