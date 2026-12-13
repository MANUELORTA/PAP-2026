import {
  activo,
  balanceCuadra,
  empresa,
  patrimonioNetoYPasivo,
  ratios,
  totalMasa,
  totales,
  type Importes,
  type Masa,
  type Ratio,
} from '../data/balanceData';
import { formatEuro, formatNumber, formatPercent } from '../utils/format';

const FUENTE = 'Fuente: datos ficticios con fines docentes (src/data/balanceData.ts)';

function variacion({ actual, anterior }: Importes): number {
  return anterior === 0 ? 0 : ((actual - anterior) / anterior) * 100;
}

function VariacionCell({ importes }: { importes: Importes }) {
  const v = variacion(importes);
  return <td className={`num${v < 0 ? ' neg' : ''}`}>{formatPercent(v, 1, true)}</td>;
}

const kpis: { label: string; importes: Importes; clave: boolean }[] = [
  { label: 'Total activo', importes: totales.activo, clave: false },
  { label: 'Patrimonio neto', importes: totales.patrimonioNeto, clave: false },
  { label: 'Pasivo', importes: totales.pasivo, clave: false },
  { label: 'Fondo de maniobra', importes: totales.fondoManiobra, clave: true },
];

function Cifras() {
  return (
    <div className="grid-4">
      {kpis.map(({ label, importes, clave }) => {
        const v = variacion(importes);
        return (
          <div key={label} className="panel">
            <p className="kpi-label">{label}</p>
            <p className={`kpi-value${clave ? ' key' : ''}`}>{formatEuro(importes.actual, 0)}</p>
            <p className="kpi-change">
              <span className={v < 0 ? 'neg' : undefined}>{formatPercent(v, 1, true)}</span> respecto a{' '}
              {formatEuro(importes.anterior, 0)} en {empresa.ejercicioAnterior}
            </p>
          </div>
        );
      })}
    </div>
  );
}

interface Segmento {
  nombre: string;
  importe: number;
  tono: string;
}

function Columna({ titulo, segmentos }: { titulo: string; segmentos: Segmento[] }) {
  const total = segmentos.reduce((acc, s) => acc + s.importe, 0);
  return (
    <div className="eq-col">
      <p className="eq-title">{titulo}</p>
      <div className="eq-stack">
        {segmentos.map((s) => {
          const pct = (s.importe / total) * 100;
          return (
            <div key={s.nombre} className={`eq-seg ${s.tono}`} style={{ height: `${pct}%` }}>
              <span>{s.nombre}</span>
              <span>
                {formatEuro(s.importe, 0)} · {formatPercent(pct, 1)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Equilibrio() {
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2 className="panel-title"><span className="num">1.</span>Equilibrio patrimonial a {empresa.fechaCierre}</h2>
          <p className="panel-sub">
            Total balance {formatEuro(totales.activo.actual, 0)}. En rojo, el fondo de maniobra: activo corriente no
            financiado con pasivo corriente
          </p>
        </div>
      </div>
      <div className="eq">
        <Columna
          titulo="Activo"
          segmentos={[
            { nombre: 'Activo no corriente', importe: totales.activoNoCorriente.actual, tono: 'g1' },
            { nombre: 'Activo corriente', importe: totales.activoCorriente.actual, tono: 'g3' },
          ]}
        />
        <Columna
          titulo="Patrimonio neto y pasivo"
          segmentos={[
            { nombre: 'Patrimonio neto', importe: totales.patrimonioNeto.actual, tono: 'g1' },
            { nombre: 'Pasivo no corriente', importe: totales.pasivoNoCorriente.actual, tono: 'g2' },
            { nombre: 'Pasivo corriente', importe: totales.pasivoCorriente.actual, tono: 'g3' },
          ]}
        />
      </div>
      <p className="eq-note">
        Fondo de maniobra: {formatEuro(totales.activoCorriente.actual, 0)} - {formatEuro(totales.pasivoCorriente.actual, 0)} ={' '}
        <strong className="key">{formatEuro(totales.fondoManiobra.actual, 0)}</strong>
      </p>
      <p className="panel-source">{FUENTE}</p>
    </section>
  );
}

function valorRatio(r: Ratio, valor: number): string {
  if (r.tipo === 'porcentaje') return formatPercent(valor, 1);
  if (r.tipo === 'euros') return formatEuro(valor, 0);
  return formatNumber(valor, 2);
}

function cambioRatio(r: Ratio): string {
  if (r.tipo === 'porcentaje') {
    const pp = r.actual - r.anterior;
    return `${pp > 0 ? '+' : ''}${formatNumber(pp, 1)} p. p.`;
  }
  return formatPercent(variacion(r), 1, true);
}

function Ratios() {
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2 className="panel-title"><span className="num">2.</span>Ratios de análisis</h2>
          <p className="panel-sub">Calculados a partir de las masas patrimoniales del balance</p>
        </div>
      </div>
      <table className="data">
        <thead>
          <tr>
            <th>Ratio</th>
            <th>Fórmula</th>
            <th className="num">{empresa.ejercicio}</th>
            <th className="num">{empresa.ejercicioAnterior}</th>
            <th className="num">Variación</th>
            <th>Lectura</th>
          </tr>
        </thead>
        <tbody>
          {ratios.map((r) => (
            <tr key={r.nombre}>
              <td><strong>{r.nombre}</strong></td>
              <td>{r.formula}</td>
              <td className="num">{valorRatio(r, r.actual)}</td>
              <td className="num">{valorRatio(r, r.anterior)}</td>
              <td className="num">{cambioRatio(r)}</td>
              <td>{r.lectura}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="panel-source">{FUENTE}</p>
    </section>
  );
}

function TablaBalance({ numero, titulo, masas, total, etiquetaTotal }: {
  numero: number;
  titulo: string;
  masas: Masa[];
  total: Importes;
  etiquetaTotal: string;
}) {
  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2 className="panel-title"><span className="num">{numero}.</span>{titulo}</h2>
          <p className="panel-sub">Importes en euros</p>
        </div>
      </div>
      <table className="data balance">
        <thead>
          <tr>
            <th>Partida</th>
            <th className="num">{empresa.fechaCierre}</th>
            <th className="num">{empresa.fechaAnterior}</th>
            <th className="num">Var. %</th>
          </tr>
        </thead>
        <tbody>
          {masas.map((m) => {
            const t = totalMasa(m);
            return [
              <tr key={m.clave} className="masa">
                <td>{m.nombre}</td>
                <td className="num">{formatNumber(t.actual)}</td>
                <td className="num">{formatNumber(t.anterior)}</td>
                <VariacionCell importes={t} />
              </tr>,
              ...m.partidas.map((p) => (
                <tr key={`${m.clave}-${p.nombre}`} className="partida">
                  <td>{p.nombre}</td>
                  <td className="num">{formatNumber(p.actual)}</td>
                  <td className="num">{formatNumber(p.anterior)}</td>
                  <VariacionCell importes={p} />
                </tr>
              )),
            ];
          })}
          <tr className="total">
            <td>{etiquetaTotal}</td>
            <td className="num">{formatNumber(total.actual)}</td>
            <td className="num">{formatNumber(total.anterior)}</td>
            <VariacionCell importes={total} />
          </tr>
        </tbody>
      </table>
      <p className="panel-source">{FUENTE}</p>
    </section>
  );
}

export default function BalanceView() {
  return (
    <>
      <p className="view-intro">
        {empresa.nombre} · Balance de situación a {empresa.fechaCierre}, comparativo con {empresa.fechaAnterior}. Modelo
        normal de cuentas anuales del PGC. Ejemplo docente con datos ficticios.
        {!balanceCuadra && <strong className="key"> El balance no cuadra: revise los datos.</strong>}
      </p>
      <Cifras />
      <Equilibrio />
      <Ratios />
      <div className="grid-2">
        <TablaBalance numero={3} titulo="Activo" masas={activo} total={totales.activo} etiquetaTotal="Total activo (A + B)" />
        <TablaBalance
          numero={4}
          titulo="Patrimonio neto y pasivo"
          masas={patrimonioNetoYPasivo}
          total={totales.patrimonioNetoYPasivo}
          etiquetaTotal="Total patrimonio neto y pasivo (A + B + C)"
        />
      </div>
    </>
  );
}
