// Opciones del formulario de beta testers. Las claves (`id`) tienen que coincidir con las
// que acepta el Worker (infrastructure/cloudflare-workers/beta-signup/src/index.js).

export const BETA_PLATFORMS = [
  { id: 'android', label: 'Android' },
  // Sin Apple Developer Program no hay TestFlight: de momento es lista de espera.
  { id: 'ios', label: 'iPhone / iPad', note: 'lista de espera' },
  { id: 'windows', label: 'Windows' },
  { id: 'macos', label: 'macOS' }
] as const;

export const BETA_APPS = [
  { id: 'soberan', label: 'Soberan', description: 'Finanzas personales' },
  { id: 'bitacora', label: 'Bitácora', description: 'Cuaderno de vuelo para pilotos ULM' },
  { id: 'riffbase', label: 'Riffbase', description: 'Partituras, ensayos y setlists para bandas' },
  { id: 'rizoma', label: 'Rizoma', description: 'Enciclopedia offline por packs' },
  { id: 'garaje', label: 'Garaje', description: 'Mantenimiento de tus vehículos' },
  { id: 'aerovector', label: 'AeroVector', description: 'Entrenamiento de barra y aro (solo iPhone / iPad)' }
] as const;
