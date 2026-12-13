// Balance de situación de Industrias Meridian, S.A. a 31/12/2025, comparativo con 31/12/2024.
// Datos ficticios con fines docentes. Modelo normal del PGC. Importes en euros.
// Solo se escriben las partidas; las masas, los totales y los ratios se calculan.

export interface Partida {
  nombre: string;
  actual: number;
  anterior: number;
}

export interface Masa {
  clave: 'anc' | 'ac' | 'pn' | 'pnc' | 'pc';
  nombre: string;
  partidas: Partida[];
}

export const empresa = {
  nombre: 'Industrias Meridian, S.A.',
  fechaCierre: '31/12/2025',
  fechaAnterior: '31/12/2024',
  ejercicio: 2025,
  ejercicioAnterior: 2024,
};

export const activo: Masa[] = [
  {
    clave: 'anc',
    nombre: 'A) Activo no corriente',
    partidas: [
      { nombre: 'Inmovilizado intangible', actual: 45000, anterior: 42000 },
      { nombre: 'Inmovilizado material', actual: 1280000, anterior: 1150000 },
      { nombre: 'Inversiones en empresas del grupo y asociadas a largo plazo', actual: 60000, anterior: 60000 },
      { nombre: 'Activos por impuesto diferido', actual: 35000, anterior: 28000 },
    ],
  },
  {
    clave: 'ac',
    nombre: 'B) Activo corriente',
    partidas: [
      { nombre: 'Existencias', actual: 610000, anterior: 560000 },
      { nombre: 'Deudores comerciales y otras cuentas a cobrar', actual: 480000, anterior: 510000 },
      { nombre: 'Inversiones financieras a corto plazo', actual: 20000, anterior: 15000 },
      { nombre: 'Efectivo y otros activos líquidos equivalentes', actual: 195000, anterior: 140000 },
    ],
  },
];

export const patrimonioNetoYPasivo: Masa[] = [
  {
    clave: 'pn',
    nombre: 'A) Patrimonio neto',
    partidas: [
      { nombre: 'Capital', actual: 500000, anterior: 500000 },
      { nombre: 'Reservas', actual: 610000, anterior: 540000 },
      { nombre: 'Resultado del ejercicio', actual: 185000, anterior: 110000 },
    ],
  },
  {
    clave: 'pnc',
    nombre: 'B) Pasivo no corriente',
    partidas: [
      { nombre: 'Provisiones a largo plazo', actual: 30000, anterior: 25000 },
      { nombre: 'Deudas a largo plazo con entidades de crédito', actual: 480000, anterior: 430000 },
    ],
  },
  {
    clave: 'pc',
    nombre: 'C) Pasivo corriente',
    partidas: [
      { nombre: 'Deudas a corto plazo con entidades de crédito', actual: 150000, anterior: 160000 },
      { nombre: 'Acreedores comerciales y otras cuentas a pagar', actual: 620000, anterior: 590000 },
      { nombre: 'Otras deudas con las Administraciones Públicas', actual: 150000, anterior: 150000 },
    ],
  },
];

export interface Importes {
  actual: number;
  anterior: number;
}

export function totalMasa(masa: Masa): Importes {
  return masa.partidas.reduce(
    (acc, p) => ({ actual: acc.actual + p.actual, anterior: acc.anterior + p.anterior }),
    { actual: 0, anterior: 0 },
  );
}

function sumar(masas: Masa[]): Importes {
  return masas.map(totalMasa).reduce(
    (acc, t) => ({ actual: acc.actual + t.actual, anterior: acc.anterior + t.anterior }),
    { actual: 0, anterior: 0 },
  );
}

function masa(clave: Masa['clave']): Importes {
  const encontrada = [...activo, ...patrimonioNetoYPasivo].find((m) => m.clave === clave);
  if (!encontrada) throw new Error(`Masa patrimonial no definida: ${clave}`);
  return totalMasa(encontrada);
}

const anc = masa('anc');
const ac = masa('ac');
const pn = masa('pn');
const pnc = masa('pnc');
const pc = masa('pc');

export const totales = {
  activoNoCorriente: anc,
  activoCorriente: ac,
  patrimonioNeto: pn,
  pasivoNoCorriente: pnc,
  pasivoCorriente: pc,
  activo: sumar(activo),
  patrimonioNetoYPasivo: sumar(patrimonioNetoYPasivo),
  pasivo: { actual: pnc.actual + pc.actual, anterior: pnc.anterior + pc.anterior },
  fondoManiobra: { actual: ac.actual - pc.actual, anterior: ac.anterior - pc.anterior },
};

export const balanceCuadra =
  totales.activo.actual === totales.patrimonioNetoYPasivo.actual &&
  totales.activo.anterior === totales.patrimonioNetoYPasivo.anterior;

export interface Ratio {
  nombre: string;
  formula: string;
  tipo: 'veces' | 'porcentaje' | 'euros';
  actual: number;
  anterior: number;
  lectura: string;
}

export const ratios: Ratio[] = [
  {
    nombre: 'Liquidez general',
    formula: 'Activo corriente / Pasivo corriente',
    tipo: 'veces',
    actual: ac.actual / pc.actual,
    anterior: ac.anterior / pc.anterior,
    lectura: 'Por encima de 1, el activo corriente cubre las deudas a corto plazo.',
  },
  {
    nombre: 'Solvencia',
    formula: 'Activo / Pasivo',
    tipo: 'veces',
    actual: totales.activo.actual / totales.pasivo.actual,
    anterior: totales.activo.anterior / totales.pasivo.anterior,
    lectura: 'Garantía que ofrece el activo frente al conjunto de deudas.',
  },
  {
    nombre: 'Endeudamiento',
    formula: 'Pasivo / Patrimonio neto',
    tipo: 'veces',
    actual: totales.pasivo.actual / pn.actual,
    anterior: totales.pasivo.anterior / pn.anterior,
    lectura: 'Euros de deuda por cada euro de fondos propios. Una bajada es favorable.',
  },
  {
    nombre: 'Autonomía financiera',
    formula: 'Patrimonio neto / Activo',
    tipo: 'porcentaje',
    actual: (pn.actual / totales.activo.actual) * 100,
    anterior: (pn.anterior / totales.activo.anterior) * 100,
    lectura: 'Parte del activo financiada con recursos propios.',
  },
  {
    nombre: 'Fondo de maniobra',
    formula: 'Activo corriente - Pasivo corriente',
    tipo: 'euros',
    actual: ac.actual - pc.actual,
    anterior: ac.anterior - pc.anterior,
    lectura: 'Parte del activo corriente financiada con recursos permanentes.',
  },
];
