# PAP-2026

Cuadro de mando en React, TypeScript y Vite, con gráficos de Recharts.

## Uso

```
npm install
npm run dev      # servidor de desarrollo
npm run build    # compilación de producción en dist/
npm run lint
```

## Estructura

- `src/App.tsx`: composición de la página.
- `src/components/`: indicadores (KpiCard), gráficos (RevenueChart, TrafficChart, ChannelChart, PerformanceChart), tabla de actividad (ActivityFeed), Sidebar y Header.
- `src/data/mockData.ts`: datos de ejemplo. Hay que sustituirlos por los datos reales.
- `src/utils/format.ts`: formato español de números (1.234,56), importes en euros, porcentajes y fechas DD/MM/AAAA.
- `src/theme.ts` e `src/index.css`: paleta y estilos.

## Criterios de estilo

Rojo #C00000 como único acento (cifra clave, numeración de epígrafes, dato destacado de cada gráfico), texto #262626, gris #595959 para lo secundario y bordes #BFBFBF. Fuente Carlito, con Calibri como alternativa. Sin degradados, sombras, iconos ni fondos oscuros. Las cabeceras de tabla llevan fondo gris y letra blanca.
