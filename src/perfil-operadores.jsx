import { useState } from "react";

const METAS = {
  kilometraje:   { meta: 17000, label: "Kilometraje",         unidad: "km",   mayorEsMejor: true  },
  rendimiento:   { meta: 3,     label: "Rendimiento",         unidad: "km/L", mayorEsMejor: true  },
  revolucion:    { meta: 2100,  label: "Máx. Revolución",     unidad: "rpm",  mayorEsMejor: false },
  frenadas:      { meta: 0,     label: "Frenadas de Pánico",  unidad: "",     mayorEsMejor: false },
  neutralizadas: { meta: 0,     label: "Neutralizadas",       unidad: "",     mayorEsMejor: false },
  excesos:       { meta: 5,     label: "Excesos Velocidad",   unidad: "",     mayorEsMejor: false },
};

const operadores = [
  { nombre: "Lopez Prieto Luis",                   kilometraje: 15998, rendimiento: 2.75, revolucion: 2278, frenadas: 0, neutralizadas: 0, excesos: 19 },
  { nombre: "Campos Martinez J. Merced",           kilometraje: 14410, rendimiento: 2.89, revolucion: 2212, frenadas: 0, neutralizadas: 0, excesos: 12 },
  { nombre: "Ramirez Prieto Francisco Alberto",    kilometraje: 19330, rendimiento: 3.06, revolucion: 2105, frenadas: 0, neutralizadas: 0, excesos: 6  },
  { nombre: "Castorena Dondiego Adolfo",           kilometraje: 16443, rendimiento: 3.06, revolucion: 1987, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Macias Campos Miguel",                kilometraje: 14863, rendimiento: 2.90, revolucion: 2172, frenadas: 0, neutralizadas: 0, excesos: 0  },
  { nombre: "Contreras Padilla Rodrigo",           kilometraje: 11988, rendimiento: 3.09, revolucion: 2213, frenadas: 0, neutralizadas: 0, excesos: 2  },
  { nombre: "Mendoza Nieto Jacob",                 kilometraje: 14716, rendimiento: 2.91, revolucion: 2226, frenadas: 0, neutralizadas: 0, excesos: 6  },
  { nombre: "Silvestre Ramirez Jose de Jesus",     kilometraje: 17725, rendimiento: 2.94, revolucion: 2038, frenadas: 1, neutralizadas: 0, excesos: 2  },
  { nombre: "Silvestre Mejia Kevin Jesus",         kilometraje: 13127, rendimiento: 3.03, revolucion: 2214, frenadas: 0, neutralizadas: 0, excesos: 3  },
  { nombre: "Yañez Medina Jose Luis",              kilometraje: 16711, rendimiento: 2.91, revolucion: 1988, frenadas: 2, neutralizadas: 0, excesos: 2  },
  { nombre: "Ruvalcaba Montañez Salvador",         kilometraje: 17439, rendimiento: 2.95, revolucion: 1998, frenadas: 0, neutralizadas: 0, excesos: 0  },
  { nombre: "Romano Lopez Edgar",                  kilometraje: 18568, rendimiento: 2.89, revolucion: 2270, frenadas: 0, neutralizadas: 0, excesos: 2  },
  { nombre: "Hernandez de Luna Jesus",             kilometraje: 14534, rendimiento: 2.98, revolucion: 2205, frenadas: 0, neutralizadas: 0, excesos: 5  },
  { nombre: "Rivera Castillo Jose Ramon",          kilometraje: 14959, rendimiento: 3.12, revolucion: 2213, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Escamilla Ortiz Isaac Ali",           kilometraje: 16573, rendimiento: 2.75, revolucion: 2265, frenadas: 1, neutralizadas: 0, excesos: 20 },
  { nombre: "Reymundo Bañuelos Ruiz",              kilometraje: 16617, rendimiento: 3.05, revolucion: 2249, frenadas: 0, neutralizadas: 0, excesos: 8  },
  { nombre: "Damasco Becerra Juan Ivan",           kilometraje: 17574, rendimiento: 2.87, revolucion: 2272, frenadas: 0, neutralizadas: 0, excesos: 6  },
  { nombre: "Santillan Paredes Jose del Pilar",    kilometraje: 14304, rendimiento: 2.66, revolucion: 2212, frenadas: 0, neutralizadas: 0, excesos: 4  },
  { nombre: "Valtierra Martin Pedro Francisco",    kilometraje: 16020, rendimiento: 2.86, revolucion: 2239, frenadas: 0, neutralizadas: 0, excesos: 4  },
  { nombre: "Carranza Candelas Nicolas",           kilometraje: 17774, rendimiento: 3.03, revolucion: 2237, frenadas: 0, neutralizadas: 0, excesos: 0  },
  { nombre: "Carranza Ramirez Edgar Abraham",      kilometraje: 15374, rendimiento: 2.65, revolucion: 2255, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Moreno Hernandez Jose de Jesus",      kilometraje: 16395, rendimiento: 3.09, revolucion: 2145, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Perez Chavez Everardo",               kilometraje: 12476, rendimiento: 2.66, revolucion: 2259, frenadas: 0, neutralizadas: 0, excesos: 5  },
  { nombre: "Martinez Salas Cesar Ivan",           kilometraje: 15662, rendimiento: 2.72, revolucion: 2139, frenadas: 0, neutralizadas: 0, excesos: 0  },
  { nombre: "Contreras Fernandez Hector Miguel",  kilometraje: 17628, rendimiento: 3.17, revolucion: 1902, frenadas: 0, neutralizadas: 0, excesos: 0  },
  { nombre: "Rios Mora Juan Anselmo",              kilometraje: 20512, rendimiento: 3.02, revolucion: 2244, frenadas: 0, neutralizadas: 0, excesos: 14 },
  { nombre: "Mayagolitia Diaz Juan David",         kilometraje: 11812, rendimiento: 2.83, revolucion: 2259, frenadas: 0, neutralizadas: 0, excesos: 5  },
  { nombre: "Garcia Cardoso Israel",               kilometraje: 18139, rendimiento: 2.85, revolucion: 2164, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Mendez Limon Cristian Axel",          kilometraje: 15763, rendimiento: 2.64, revolucion: 2261, frenadas: 0, neutralizadas: 0, excesos: 14 },
  { nombre: "Silva Sanchez Oscar Alan",            kilometraje: 17518, rendimiento: 2.98, revolucion: 2259, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Garcia Solis Abiel Alejandro",        kilometraje: 21715, rendimiento: 2.88, revolucion: 2237, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Rodriguez Delgado Uriel",             kilometraje: 15936, rendimiento: 2.78, revolucion: 2242, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Alvarado Velazquez Juan Ramón",       kilometraje: 3066,  rendimiento: 2.64, revolucion: 2284, frenadas: 0, neutralizadas: 0, excesos: 6  },
  { nombre: "Infante Contreras Jose Maclovio",     kilometraje: 17911, rendimiento: 2.94, revolucion: 2013, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Salazar Castañon Jose Antonio",       kilometraje: 19372, rendimiento: 2.88, revolucion: 2256, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Fonseca Espinosa Juan Carlos",        kilometraje: 17437, rendimiento: 3.07, revolucion: 2284, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "De Santiago Cura Raul",               kilometraje: 20466, rendimiento: 2.91, revolucion: 2239, frenadas: 0, neutralizadas: 0, excesos: 3  },
  { nombre: "Esquivia De Loza Abel",               kilometraje: 16651, rendimiento: 2.85, revolucion: 2103, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Velazquez Morales Juan Alexis",       kilometraje: 8182,  rendimiento: 2.81, revolucion: 2212, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Mata Castorena Marcos",               kilometraje: 7090,  rendimiento: 2.99, revolucion: 2217, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Alfaro Vazquez Jose Alejandro",       kilometraje: 4070,  rendimiento: 3.06, revolucion: 2243, frenadas: 0, neutralizadas: 0, excesos: 1  },
  { nombre: "Becerra Guardado Rogelio Raul",       kilometraje: 0,     rendimiento: 0,    revolucion: 0,    frenadas: 0, neutralizadas: 0, excesos: 0  },
];

function calcScore(op) {
  const checks = [
    op.kilometraje >= METAS.kilometraje.meta,
    op.rendimiento >= METAS.rendimiento.meta,
    op.revolucion  <= METAS.revolucion.meta,
    op.frenadas    <= METAS.frenadas.meta,
    op.neutralizadas <= METAS.neutralizadas.meta,
    op.excesos     <= METAS.excesos.meta,
  ];
  return checks.filter(Boolean).length;
}

function getCumplimiento(score) {
  if (score === 6) return { label: "EXCELENTE",      color: "#10b981", bg: "#022c22", dot: "#10b981" };
  if (score >= 4) return { label: "BIEN",            color: "#f97316", bg: "#1c1207", dot: "#f97316" };
  if (score >= 2) return { label: "REGULAR",         color: "#eab308", bg: "#1c1a05", dot: "#eab308" };
  return           { label: "ESFUÉRZATE MÁS",        color: "#ef4444", bg: "#1f0606", dot: "#ef4444" };
}

function getBar(value, meta, mayorEsMejor) {
  let pct, ok;
  if (mayorEsMejor) {
    pct = Math.min((value / meta) * 100, 150);
    ok  = value >= meta;
  } else {
    if (meta === 0) {
      ok  = value === 0;
      pct = value === 0 ? 100 : Math.max(0, 100 - value * 10);
    } else {
      pct = Math.min((value / meta) * 100, 150);
      ok  = value <= meta;
    }
  }
  return { pct: Math.min(pct, 100), ok };
}

function CriterioRow({ criterio, value, cfg }) {
  const { meta, label, unidad, mayorEsMejor } = cfg;
  const { pct, ok } = getBar(value, meta, mayorEsMejor);
  const barColor = ok ? "#10b981" : "#ef4444";

  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
        <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, letterSpacing: 0.8, textTransform: "uppercase" }}>{label}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 11, color: "#475569" }}>Meta: <b style={{ color: "#64748b" }}>{meta}{unidad}</b></span>
          <span style={{
            fontSize: 13, fontWeight: 800,
            color: ok ? "#10b981" : "#ef4444",
            minWidth: 52, textAlign: "right",
          }}>{value === 0 && criterio === "kilometraje" && value === 0 ? "—" : `${value}${unidad}`}</span>
          <span style={{ fontSize: 14 }}>{ok ? "✓" : "✗"}</span>
        </div>
      </div>
      <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 99, overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${pct}%`,
          background: `linear-gradient(90deg, ${barColor}88, ${barColor})`,
          borderRadius: 99,
          transition: "width 0.6s cubic-bezier(.4,0,.2,1)",
        }} />
      </div>
    </div>
  );
}

function OperadorCard({ op, index }) {
  const score = calcScore(op);
  const cum   = getCumplimiento(score);
  const iniciales = op.nombre.split(" ").slice(0,2).map(w=>w[0]).join("").toUpperCase();

  return (
    <div style={{
      background: "linear-gradient(145deg, #0f1e38 0%, #0d1b30 100%)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 16,
      overflow: "hidden",
      boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
      transition: "transform 0.2s, box-shadow 0.2s",
    }}
    onMouseEnter={e => { e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.5)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="0 4px 24px rgba(0,0,0,0.4)"; }}
    >
      {/* Header */}
      <div style={{
        background: "linear-gradient(90deg, #0d2045 0%, #1a3460 100%)",
        borderBottom: `3px solid ${cum.color}`,
        padding: "16px 20px",
        display: "flex", alignItems: "center", gap: 14,
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12,
          background: `linear-gradient(135deg, ${cum.color}33, ${cum.color}66)`,
          border: `2px solid ${cum.color}55`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 15, fontWeight: 900, color: cum.color, flexShrink: 0,
        }}>{iniciales}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: "#e2e8f0", lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {op.nombre}
          </div>
          <div style={{ fontSize: 10, color: "#475569", marginTop: 3, letterSpacing: 0.8 }}>OPERADOR #{index + 1}</div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{
            display: "inline-block",
            background: cum.bg,
            border: `1px solid ${cum.color}44`,
            borderRadius: 8, padding: "4px 10px",
            fontSize: 9, fontWeight: 800, color: cum.color,
            letterSpacing: 0.8, textTransform: "uppercase",
          }}>{cum.label}</div>
          <div style={{ fontSize: 10, color: "#475569", marginTop: 4 }}>
            <span style={{ color: cum.color, fontWeight: 800 }}>{score}</span>/6 criterios
          </div>
        </div>
      </div>

      {/* Score visual */}
      <div style={{ padding: "12px 20px 4px", display: "flex", gap: 5 }}>
        {Array.from({length: 6}).map((_,i) => (
          <div key={i} style={{
            flex: 1, height: 5, borderRadius: 99,
            background: i < score ? cum.color : "rgba(255,255,255,0.07)",
            transition: "background 0.3s",
          }} />
        ))}
      </div>

      {/* Criterios */}
      <div style={{ padding: "14px 20px 16px" }}>
        {Object.entries(METAS).map(([key, cfg]) => (
          <CriterioRow key={key} criterio={key} value={op[key]} cfg={cfg} />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("TODOS");

  const filtrados = operadores.filter(op => {
    const matchNombre = op.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const score = calcScore(op);
    const cum   = getCumplimiento(score).label;
    const matchFiltro = filtro === "TODOS" || cum === filtro;
    return matchNombre && matchFiltro;
  });

  const conteos = {
    "EXCELENTE":      operadores.filter(o => getCumplimiento(calcScore(o)).label === "EXCELENTE").length,
    "BIEN":           operadores.filter(o => getCumplimiento(calcScore(o)).label === "BIEN").length,
    "REGULAR":        operadores.filter(o => getCumplimiento(calcScore(o)).label === "REGULAR").length,
    "ESFUÉRZATE MÁS": operadores.filter(o => getCumplimiento(calcScore(o)).label === "ESFUÉRZATE MÁS").length,
  };
  const colores = { "EXCELENTE": "#10b981", "BIEN": "#f97316", "REGULAR": "#eab308", "ESFUÉRZATE MÁS": "#ef4444" };

  return (
    <div style={{
      fontFamily: "'Barlow Condensed', 'Oswald', sans-serif",
      background: "linear-gradient(160deg, #070e1c 0%, #0a1628 60%, #06111f 100%)",
      minHeight: "100vh",
      color: "#e2e8f0",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;600;700;800&family=Barlow:wght@300;400;500&display=swap" rel="stylesheet" />

      {/* HEADER */}
      <div style={{
        background: "linear-gradient(90deg, #0a1628 0%, #0d2045 70%, #f97316 200%)",
        borderBottom: "3px solid #f97316",
        padding: "20px 32px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        boxShadow: "0 4px 30px rgba(249,115,22,0.2)",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            width: 46, height: 46, borderRadius: 10,
            background: "linear-gradient(135deg, #f97316, #ea580c)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
          }}>🚛</div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: 2, color: "#fff", textTransform: "uppercase" }}>
              Perfiles de Desempeño
            </div>
            <div style={{ fontSize: 11, color: "#64748b", letterSpacing: 1.5 }}>FLOTA VEHICULAR · INDICADORES INDIVIDUALES</div>
          </div>
        </div>
        <div style={{ fontSize: 13, color: "#64748b" }}>
          <span style={{ color: "#f97316", fontWeight: 800 }}>{filtrados.length}</span> operadores
        </div>
      </div>

      <div style={{ padding: "24px 32px" }}>

        {/* FILTROS */}
        <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
          <input
            placeholder="Buscar operador..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            style={{
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8, padding: "8px 14px", color: "#e2e8f0", fontSize: 13,
              outline: "none", fontFamily: "inherit", minWidth: 220,
            }}
          />
          {["TODOS","EXCELENTE","BIEN","REGULAR","ESFUÉRZATE MÁS"].map(f => (
            <button key={f} onClick={() => setFiltro(f)} style={{
              background: filtro === f ? (f === "TODOS" ? "#f97316" : colores[f]) : "rgba(255,255,255,0.05)",
              border: `1px solid ${filtro === f ? (f === "TODOS" ? "#f97316" : colores[f]) : "rgba(255,255,255,0.1)"}`,
              borderRadius: 8, padding: "7px 14px",
              color: filtro === f ? "#fff" : "#94a3b8",
              fontSize: 11, fontWeight: 700, cursor: "pointer",
              fontFamily: "inherit", letterSpacing: 0.8, textTransform: "uppercase",
              transition: "all 0.15s",
            }}>
              {f} {f !== "TODOS" && <span style={{ opacity: 0.75 }}>({conteos[f]})</span>}
            </button>
          ))}
        </div>

        {/* METAS REFERENCIA */}
        <div style={{
          background: "rgba(249,115,22,0.06)",
          border: "1px solid rgba(249,115,22,0.2)",
          borderRadius: 10, padding: "12px 20px",
          display: "flex", gap: 28, flexWrap: "wrap",
          marginBottom: 24,
        }}>
          <span style={{ fontSize: 11, color: "#f97316", fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase", alignSelf: "center" }}>METAS:</span>
          {Object.entries(METAS).map(([k, cfg]) => (
            <div key={k} style={{ fontSize: 11, color: "#94a3b8" }}>
              {cfg.label}: <b style={{ color: "#f97316" }}>{cfg.meta}{cfg.unidad}</b>
              <span style={{ color: "#475569", marginLeft: 4 }}>{cfg.mayorEsMejor ? "↑ mín." : "↓ máx."}</span>
            </div>
          ))}
        </div>

        {/* GRID DE TARJETAS */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
          gap: 20,
        }}>
          {filtrados.map((op, i) => (
            <OperadorCard key={op.nombre} op={op} index={operadores.indexOf(op)} />
          ))}
        </div>

        {filtrados.length === 0 && (
          <div style={{ textAlign: "center", padding: 60, color: "#334155" }}>
            No se encontraron operadores
          </div>
        )}
      </div>
    </div>
  );
}
