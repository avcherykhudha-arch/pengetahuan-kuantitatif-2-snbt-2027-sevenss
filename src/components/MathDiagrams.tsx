import React from 'react';
import { PQTableData } from '../types/exam';
import { SOAL_4_SEGMENTS } from '../utils/scoring';

/**
 * Exact, mathematically crisp SVG coordinate figure for Soal 4.
 * Consumes SOAL_4_SEGMENTS directly so the visual drawing is guaranteed
 * identical to the unit-tested mathematical proof (16 exact triangles).
 */
export const TriangleGridQ4: React.FC = () => {
  const size = 340;
  const padLeft = 48;
  const padRight = 38;
  const padTop = 36;
  const padBottom = 42;
  const plotW = size - padLeft - padRight;
  const plotH = size - padTop - padBottom;

  const toX = (x: number) => padLeft + (x / 4) * plotW;
  const toY = (y: number) => padTop + plotH - (y / 4) * plotH;

  // All key labeled vertices matching the authentic PDF coordinate aesthetic
  const labeledPoints: Array<{
    x: number;
    y: number;
    dx: number;
    dy: number;
    anchor: 'start' | 'middle' | 'end';
  }> = [
    { x: 0, y: 0, dx: 0, dy: 18, anchor: 'middle' },
    { x: 1, y: 0, dx: 0, dy: 18, anchor: 'middle' },
    { x: 2, y: 0, dx: 0, dy: 18, anchor: 'middle' },
    { x: 3, y: 0, dx: 0, dy: 18, anchor: 'middle' },
    { x: 4, y: 0, dx: 0, dy: 18, anchor: 'middle' },
    { x: 1, y: 1, dx: -7, dy: -8, anchor: 'end' },
    { x: 2, y: 1, dx: -5, dy: -6, anchor: 'end' },
    { x: 3, y: 1, dx: 6, dy: 13, anchor: 'start' },
    { x: 4, y: 1, dx: 8, dy: 4, anchor: 'start' },
    { x: 2, y: 2, dx: -7, dy: -8, anchor: 'end' },
    { x: 3, y: 2, dx: -5, dy: -6, anchor: 'end' },
    { x: 4, y: 2, dx: 8, dy: 4, anchor: 'start' },
    { x: 3, y: 3, dx: -7, dy: -8, anchor: 'end' },
    { x: 4, y: 3, dx: 8, dy: 4, anchor: 'start' },
    { x: 4, y: 4, dx: 4, dy: -10, anchor: 'middle' },
  ];

  return (
    <figure className="flex flex-col items-center w-full">
      <div className="w-full max-w-[360px] rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="w-full h-auto select-none"
          role="img"
          aria-label="Bangun datar segitiga pada grid koordinat (0,0) sampai (4,4) dengan diagonal utama y = x dan diagonal sejajar y = x - 2"
        >
          {/* Faint background drafting grid */}
          {[0, 1, 2, 3, 4].map((v) => (
            <React.Fragment key={`bg-${v}`}>
              <line
                x1={toX(v)}
                y1={toY(0)}
                x2={toX(v)}
                y2={toY(4)}
                stroke="#e2e8f0"
                strokeWidth="0.9"
                strokeDasharray="3 3"
              />
              <line
                x1={toX(0)}
                y1={toY(v)}
                x2={toX(4)}
                y2={toY(v)}
                stroke="#e2e8f0"
                strokeWidth="0.9"
                strokeDasharray="3 3"
              />
            </React.Fragment>
          ))}

          {/* Subtle shaded region inside the main right triangle */}
          <polygon
            points={`${toX(0)},${toY(0)} ${toX(4)},${toY(0)} ${toX(4)},${toY(4)}`}
            fill="#eff6ff"
            fillOpacity="0.65"
          />

          {/* Draw exact segments from SOAL_4_SEGMENTS */}
          {SOAL_4_SEGMENTS.map((seg, idx) => {
            const isDiagonal = seg.x1 !== seg.x2 && seg.y1 !== seg.y2;
            return (
              <line
                key={idx}
                x1={toX(seg.x1)}
                y1={toY(seg.y1)}
                x2={toX(seg.x2)}
                y2={toY(seg.y2)}
                stroke={isDiagonal ? '#0284c7' : '#0b1e3d'}
                strokeWidth={isDiagonal ? '2.4' : '1.9'}
                strokeLinecap="round"
              />
            );
          })}

          {/* Intersection nodes & coordinate labels */}
          {labeledPoints.map((pt, idx) => (
            <g key={idx}>
              <circle
                cx={toX(pt.x)}
                cy={toY(pt.y)}
                r="2.9"
                fill="#1d4ed8"
                stroke="#ffffff"
                strokeWidth="1"
              />
              <text
                x={toX(pt.x) + pt.dx}
                y={toY(pt.y) + pt.dy}
                textAnchor={pt.anchor}
                className="font-mono"
                fontSize="8.8"
                fontWeight="600"
                fill="#0b1e3d"
              >
                ({pt.x},{pt.y})
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="mt-2 text-xs text-slate-500 text-center">
        Sketsa koordinat skala tepat — seluruh titik berada pada koordinat bilangan bulat
      </figcaption>
    </figure>
  );
};

/**
 * Exact, mathematically crisp SVG coordinate figure for Kelompok Soal 9–11:
 * Segitiga KLM dengan K(6, 12), L(2, 3), dan M(10, 3).
 */
export const PrismTriangleQ911: React.FC = () => {
  const width = 340;
  const height = 300;
  const padLeft = 40;
  const padRight = 32;
  const padTop = 32;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  // Axis ranges: x from 0..12, y from 0..14
  const toX = (x: number) => padLeft + (x / 12) * plotW;
  const toY = (y: number) => padTop + plotH - (y / 14) * plotH;

  const K = { x: toX(6), y: toY(12) };
  const L = { x: toX(2), y: toY(3) };
  const M = { x: toX(10), y: toY(3) };

  return (
    <figure className="flex flex-col items-center w-full">
      <div className="w-full max-w-[360px] rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto select-none"
          role="img"
          aria-label="Segitiga KLM pada bidang koordinat dengan titik K(6,12), L(2,3), dan M(10,3)"
        >
          {/* Subtle coordinate grid lines */}
          {[0, 2, 4, 6, 8, 10, 12].map((gx) => (
            <line
              key={`gx-${gx}`}
              x1={toX(gx)}
              y1={toY(0)}
              x2={toX(gx)}
              y2={toY(14)}
              stroke="#f1f5f9"
              strokeWidth="1"
            />
          ))}
          {[0, 3, 6, 9, 12].map((gy) => (
            <line
              key={`gy-${gy}`}
              x1={toX(0)}
              y1={toY(gy)}
              x2={toX(12)}
              y2={toY(gy)}
              stroke="#f1f5f9"
              strokeWidth="1"
            />
          ))}

          {/* Axes */}
          <line
            x1={toX(0)}
            y1={toY(0)}
            x2={toX(12)}
            y2={toY(0)}
            stroke="#94a3b8"
            strokeWidth="1.2"
          />
          <line
            x1={toX(0)}
            y1={toY(0)}
            x2={toX(0)}
            y2={toY(14)}
            stroke="#94a3b8"
            strokeWidth="1.2"
          />

          {/* Axis numeric ticks */}
          {[2, 6, 10].map((tx) => (
            <text
              key={`tx-${tx}`}
              x={toX(tx)}
              y={toY(0) + 14}
              textAnchor="middle"
              fontSize="9"
              fill="#64748b"
              className="font-mono"
            >
              {tx}
            </text>
          ))}
          {[3, 6, 9, 12].map((ty) => (
            <text
              key={`ty-${ty}`}
              x={toX(0) - 8}
              y={toY(ty) + 3}
              textAnchor="end"
              fontSize="9"
              fill="#64748b"
              className="font-mono"
            >
              {ty}
            </text>
          ))}

          {/* Triangle KLM fill & stroke */}
          <polygon
            points={`${K.x},${K.y} ${L.x},${L.y} ${M.x},${M.y}`}
            fill="rgba(6, 182, 212, 0.12)"
            stroke="#0b1e3d"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Dashed coordinate guide lines (x=6 and y=3 reference) */}
          <line
            x1={K.x}
            y1={K.y}
            x2={K.x}
            y2={L.y}
            stroke="#0284c7"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            opacity="0.55"
          />

          {/* Vertex Dots */}
          <circle cx={K.x} cy={K.y} r="4" fill="#1d4ed8" stroke="#fff" strokeWidth="1.5" />
          <circle cx={L.x} cy={L.y} r="4" fill="#1d4ed8" stroke="#fff" strokeWidth="1.5" />
          <circle cx={M.x} cy={M.y} r="4" fill="#1d4ed8" stroke="#fff" strokeWidth="1.5" />

          {/* Vertex labels matching PDF */}
          <text
            x={K.x}
            y={K.y - 11}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill="#0b1e3d"
            className="font-mono"
          >
            K(6,12)
          </text>
          <text
            x={L.x - 4}
            y={L.y + 18}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill="#0b1e3d"
            className="font-mono"
          >
            L(2,3)
          </text>
          <text
            x={M.x + 4}
            y={M.y + 18}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill="#0b1e3d"
            className="font-mono"
          >
            M(10,3)
          </text>

          {/* Axis letters */}
          <text x={toX(12) + 8} y={toY(0) + 4} fontSize="10" fontStyle="italic" fill="#475569">
            x
          </text>
          <text x={toX(0)} y={toY(14) - 8} textAnchor="middle" fontSize="10" fontStyle="italic" fill="#475569">
            y
          </text>
        </svg>
      </div>
      <figcaption className="mt-2 text-xs text-slate-500 text-center">
        Alas prisma segitiga KLM (satuan sumbu dalam cm)
      </figcaption>
    </figure>
  );
};

/**
 * Crisp stacked fraction helper
 */
export const Frac: React.FC<{ num: React.ReactNode; den: React.ReactNode }> = ({
  num,
  den,
}) => (
  <span className="math-frac font-math">
    <span className="num">{num}</span>
    <span className="den">{den}</span>
  </span>
);

/**
 * Piecewise function definition matching Soal 5 PDF aesthetic
 */
export const PiecewiseFormulaQ5: React.FC = () => (
  <div className="my-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-4 overflow-x-auto">
    <p className="text-sm sm:text-base text-slate-800 mb-3">
      Untuk setiap bilangan bulat <span className="font-math italic font-semibold">k</span> didefinisikan:
    </p>
    <div className="flex items-center justify-center gap-2 font-math text-base sm:text-lg text-[#0b1e3d] min-w-[280px]">
      <span className="font-semibold whitespace-nowrap">⟨<em className="px-0.5">k</em>⟩ =</span>
      <span
        aria-hidden="true"
        className="text-[4.6rem] leading-none font-light text-blue-700 select-none -mr-1"
      >
        {'{'}
      </span>
      <div className="flex flex-col gap-3 text-left text-sm sm:text-base">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold">
            <Frac num={<><em>k</em><sup>2</sup></>} den="4" /> − 3
          </span>
          <span className="text-slate-600 font-sans text-xs sm:text-sm">
            , jika <em>k</em> genap dan <em>k</em> ≥ 2
          </span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold">
            5 − <Frac num={<><em>k</em><sup>2</sup></>} den="2" />
          </span>
          <span className="text-slate-600 font-sans text-xs sm:text-sm">
            , jika <em>k</em> genap dan <em>k</em> &lt; 2
          </span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold">
            <Frac num={<><em>k</em><sup>2</sup> − 1</>} den="4" />
          </span>
          <span className="text-slate-600 font-sans text-xs sm:text-sm">
            , jika <em>k</em> ganjil
          </span>
        </div>
      </div>
    </div>
  </div>
);

/**
 * Special 3x2 bracket notation matching Soal 16 PDF aesthetic
 */
export const MatrixFormulaQ16: React.FC = () => (
  <div className="my-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-4 overflow-x-auto">
    <p className="text-sm sm:text-base text-slate-800 mb-3">
      Untuk setiap bilangan bulat{' '}
      <span className="font-math italic font-semibold">a, b, c, d, p,</span> dan{' '}
      <span className="font-math italic font-semibold">q</span> didefinisikan:
    </p>
    <div className="flex items-center justify-center gap-3 font-math text-base sm:text-lg text-[#0b1e3d] min-w-[280px]">
      <div className="inline-flex items-center gap-1 border-l-2 border-r-2 border-blue-700 rounded-[2px] px-3 py-1 bg-white">
        <div className="grid grid-cols-2 gap-x-5 gap-y-0.5 text-center italic font-semibold">
          <span>a</span>
          <span>b</span>
          <span>c</span>
          <span>d</span>
          <span>p</span>
          <span>q</span>
        </div>
      </div>
      <span className="font-semibold">=</span>
      <span className="font-semibold whitespace-nowrap">
        (<em>a</em> − <em>c</em> + <em>p</em>) × (<em>b</em> + <em>d</em> − <em>q</em>)
      </span>
    </div>
  </div>
);

/**
 * Inline 3x2 matrix cell renderer specifically for Soal 16 P table cell
 */
export const MatrixCellQ16: React.FC = () => (
  <div className="inline-flex items-center border-l-2 border-r-2 border-[#0b1e3d] px-3 py-0.5 bg-white font-math font-semibold text-base text-[#0b1e3d]">
    <div className="grid grid-cols-2 gap-x-5 gap-y-0.5 text-center">
      <span>4</span>
      <span>3</span>
      <span>2</span>
      <span>5</span>
      <span className="italic">m</span>
      <span className="italic">m</span>
    </div>
  </div>
);

/**
 * SPLTV system of 3 equations with curly brace matching Soal 17 PDF aesthetic
 */
export const SPLTVFormulaQ17: React.FC = () => (
  <div className="my-2 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-4 overflow-x-auto">
    <p className="text-sm sm:text-base text-slate-800 mb-3">
      Sistem persamaan linear dalam{' '}
      <span className="font-math italic font-semibold">x, y,</span> dan{' '}
      <span className="font-math italic font-semibold">z</span> yaitu:
    </p>
    <div className="flex items-center justify-center gap-2 font-math text-base sm:text-lg text-[#0b1e3d] min-w-[240px]">
      <span
        aria-hidden="true"
        className="text-[4.2rem] leading-none font-light text-blue-700 select-none -mr-1"
      >
        {'{'}
      </span>
      <div className="flex flex-col gap-1 font-semibold tracking-wide">
        <div>
          <em>x</em> − 3<em>y</em> + 2<em>z</em> = 14
        </div>
        <div className="pl-5">
          3<em>y</em> − <em>z</em> = 9
        </div>
        <div>
          <em>x</em> + 6<em>y</em> − 5<em>z</em> = 29
        </div>
      </div>
    </div>
  </div>
);

/**
 * Clean P & Q Comparison Table matching PDF aesthetic
 */
export const PQComparisonTable: React.FC<{
  data: PQTableData;
  isMatrixP?: boolean;
}> = ({ data, isMatrixP = false }) => {
  const renderFractionOrText = (raw: string) => {
    const match = raw.match(/^([^/]+)\s*\/\s*([^/]+)$/);
    if (match) {
      return (
        <Frac
          num={<span className="font-semibold">{match[1].trim()}</span>}
          den={<span className="font-semibold">{match[2].trim()}</span>}
        />
      );
    }
    return <span className="font-math font-semibold text-base">{raw}</span>;
  };

  return (
    <div className="my-4 w-full max-w-md mx-auto overflow-hidden rounded-xl border border-slate-300 shadow-xs">
      <table className="w-full border-collapse text-center">
        <thead>
          <tr className="bg-gradient-to-r from-[#0b1e3d] to-[#1d4ed8] text-white">
            <th className="w-1/2 py-2.5 px-4 text-sm font-bold tracking-wider border-r border-white/20">
              P
            </th>
            <th className="w-1/2 py-2.5 px-4 text-sm font-bold tracking-wider">
              Q
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-white text-[#0b1e3d]">
            <td className="py-4 px-4 border-r border-slate-200 align-middle text-base sm:text-lg">
              {isMatrixP ? <MatrixCellQ16 /> : renderFractionOrText(data.pContent)}
            </td>
            <td className="py-4 px-4 align-middle text-base sm:text-lg">
              {renderFractionOrText(data.qContent)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
