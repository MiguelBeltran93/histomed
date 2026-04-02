import { useState } from "react";

/* ─── DATA MOCK ─── */
const mockDocs = [
  {
    id: 1, type: "exam", title: "Hemograma completo",
    date: "12 Mar 2025", month: "Marzo 2025", doctor: "Dra. Torres",
    category: "exámenes", color: "#378ADD",
    tags: ["anemia", "hemoglobina", "leucocitos", "hemograma"],
    summary: "Anemia leve. Hemoglobina 11.2 g/dL (bajo rango). Leucocitos y plaquetas normales.",
  },
  {
    id: 2, type: "formula", title: "Fórmula — Sulfato ferroso",
    date: "18 Mar 2025", month: "Marzo 2025", doctor: "Dra. Torres",
    category: "medicamentos", color: "#639922",
    tags: ["sulfato ferroso", "hierro", "anemia"],
    summary: "Prescripción de sulfato ferroso 300mg por anemia leve detectada en hemograma.",
  },
  {
    id: 3, type: "formula", title: "Fórmula — Losartán 50mg",
    date: "1 Feb 2025", month: "Febrero 2025", doctor: "Dr. Ramírez",
    category: "medicamentos", color: "#639922",
    tags: ["losartán", "hipertensión", "tensión arterial"],
    summary: "Losartán 50mg para control de hipertensión arterial. 1 vez al día.",
  },
  {
    id: 4, type: "incapacity", title: "Incapacidad 5 días — gripa",
    date: "15 Ene 2025", month: "Enero 2025", doctor: "Dr. Gómez",
    category: "consultas", color: "#BA7517",
    tags: ["gripa", "incapacidad", "infección respiratoria"],
    summary: "Incapacidad de 5 días por infección respiratoria aguda (gripa).",
  },
  {
    id: 5, type: "vaccine", title: "Vacuna Fiebre Amarilla",
    date: "3 Ene 2025", month: "Enero 2025", doctor: "Centro Médico",
    category: "vacunas", color: "#7F77DD",
    tags: ["vacuna", "fiebre amarilla", "inmunización"],
    summary: "Vacunación contra fiebre amarilla. Válida por 10 años.",
  },
  {
    id: 6, type: "exam", title: "Ecografía abdominal",
    date: "20 Nov 2024", month: "Noviembre 2024", doctor: "Dra. Torres",
    category: "exámenes", color: "#378ADD",
    tags: ["ecografía", "abdomen", "hígado", "vesícula"],
    summary: "Ecografía abdominal sin hallazgos patológicos. Hígado y vesícula normales.",
  },
  {
    id: 7, type: "exam", title: "Hemograma completo",
    date: "5 Sep 2024", month: "Septiembre 2024", doctor: "Dra. Torres",
    category: "exámenes", color: "#378ADD",
    tags: ["anemia", "hemoglobina", "hemograma"],
    summary: "Hemoglobina 11.8 g/dL (bajo rango). Anemia leve. Control en 3 meses.",
  },
  {
    id: 8, type: "formula", title: "Fórmula — Metformina 850mg",
    date: "10 Ago 2024", month: "Agosto 2024", doctor: "Dr. Ramírez",
    category: "medicamentos", color: "#639922",
    tags: ["metformina", "diabetes", "glucosa"],
    summary: "Metformina 850mg 2 veces al día para control de glucosa.",
  },
];

const mockMeds = [
  { id: 1, name: "Losartán",   dose: "50mg",  freq: "1 vez al día",   time: "08:00",         active: true  },
  { id: 2, name: "Metformina", dose: "850mg", freq: "2 veces al día", time: "08:00 / 20:00", active: true  },
  { id: 3, name: "Ibuprofeno", dose: "400mg", freq: "Cada 8 horas",   time: "Según dolor",   active: false },
];

const mockAppts = [
  { id: 1, title: "Cardiología — control",    date: "15 Abr 2025", time: "10:30", doctor: "Dr. Ramírez", place: "Clínica del Country", upcoming: true  },
  { id: 2, title: "Optometría",               date: "28 Abr 2025", time: "14:00", doctor: "Dra. Pinto",  place: "Óptica Visión",       upcoming: true  },
  { id: 3, title: "Control tensión arterial", date: "5 Mar 2025",  time: "09:00", doctor: "Dr. Ramírez", place: "Clínica del Country", upcoming: false },
];

const BLUE = "#185FA5";

const S = {
  card: {
    background: "#fff", borderRadius: 14,
    padding: "12px 14px", marginBottom: 8,
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    border: "1px solid #F1F5F9",
  },
  sectionTitle: {
    fontSize: 11, fontWeight: 700, color: "#94A3B8",
    textTransform: "uppercase", letterSpacing: 1,
    margin: "16px 0 8px",
  },
  pill: (active, color = BLUE) => ({
    padding: "6px 14px", borderRadius: 20, border: "none",
    cursor: "pointer", fontSize: 12, fontWeight: 600,
    background: active ? color : "#F1F5F9",
    color: active ? "#fff" : "#64748B",
    whiteSpace: "nowrap",
  }),
};

/* ════════════════════════════════
   RESUMEN GENERAL
════════════════════════════════ */
function ResumenGeneral({ onClose }) {
  const totalDocs   = mockDocs.length;
  const byCategory  = mockDocs.reduce((a, d) => { a[d.category] = (a[d.category]||0)+1; return a; }, {});
  const doctors     = [...new Set(mockDocs.map(d => d.doctor))];
  const allTags     = mockDocs.flatMap(d => d.tags);
  const tagCount    = allTags.reduce((a, t) => { a[t] = (a[t]||0)+1; return a; }, {});
  const topTags     = Object.entries(tagCount).sort((a,b)=>b[1]-a[1]).slice(0,8);
  const catColors   = { exámenes:"#378ADD", medicamentos:"#639922", consultas:"#BA7517", vacunas:"#7F77DD" };
  const catEmojis   = { exámenes:"🧪", medicamentos:"💊", consultas:"📋", vacunas:"💉" };

  return (
    <div style={{ padding:"0 16px 100px" }}>
      {/* Header */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", margin:"14px 0 16px" }}>
        <div>
          <h3 style={{ fontSize:17, fontWeight:700, color:"#1E293B", margin:0 }}>Resumen general</h3>
          <p style={{ fontSize:12, color:"#94A3B8", margin:"2px 0 0" }}>Todo tu historial de un vistazo</p>
        </div>
        <button onClick={onClose} style={{ background:"#F1F5F9", border:"none", borderRadius:10, padding:"6px 12px", fontSize:12, fontWeight:600, color:"#64748B", cursor:"pointer" }}>← Volver</button>
      </div>

      {/* Stat cards */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
        {[
          { label:"Total documentos", value:totalDocs,           color:"#185FA5", bg:"#EFF6FF" },
          { label:"Médicos distintos", value:doctors.length,     color:"#639922", bg:"#F0FDF4" },
          { label:"Meds activos",      value:mockMeds.filter(m=>m.active).length, color:"#BA7517", bg:"#FEFCE8" },
          { label:"Citas próximas",    value:mockAppts.filter(a=>a.upcoming).length, color:"#7F77DD", bg:"#F5F3FF" },
        ].map(s => (
          <div key={s.label} style={{ background:s.bg, borderRadius:14, padding:"14px 14px" }}>
            <div style={{ fontSize:28, fontWeight:800, color:s.color }}>{s.value}</div>
            <div style={{ fontSize:11, color:"#64748B", marginTop:2, fontWeight:600 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Por categoría */}
      <p style={S.sectionTitle}>Documentos por categoría</p>
      {Object.entries(byCategory).map(([cat, count]) => (
        <div key={cat} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:8 }}>
          <span style={{ fontSize:16, width:24 }}>{catEmojis[cat]}</span>
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
              <span style={{ fontSize:13, fontWeight:600, color:"#374151" }}>{cat.charAt(0).toUpperCase()+cat.slice(1)}</span>
              <span style={{ fontSize:12, color:"#94A3B8" }}>{count} docs</span>
            </div>
            <div style={{ height:6, background:"#F1F5F9", borderRadius:4, overflow:"hidden" }}>
              <div style={{ height:"100%", width:`${(count/totalDocs)*100}%`, background:catColors[cat]||"#94A3B8", borderRadius:4 }}/>
            </div>
          </div>
        </div>
      ))}

      {/* Diagnósticos frecuentes */}
      <p style={S.sectionTitle}>Diagnósticos y temas frecuentes</p>
      <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:16 }}>
        {topTags.map(([tag, count]) => (
          <span key={tag} style={{
            padding:"5px 12px", borderRadius:20, fontSize:12, fontWeight:600,
            background: count >= 2 ? "#EFF6FF" : "#F8FAFC",
            color:       count >= 2 ? BLUE      : "#64748B",
            border:      count >= 2 ? `1px solid #BFDBFE` : "1px solid #E2E8F0",
          }}>
            {tag} {count >= 2 ? `×${count}` : ""}
          </span>
        ))}
      </div>

      {/* Médicos */}
      <p style={S.sectionTitle}>Médicos tratantes</p>
      {doctors.map(doc => {
        const docDocs = mockDocs.filter(d => d.doctor === doc);
        return (
          <div key={doc} style={{ ...S.card, display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:38, height:38, borderRadius:12, background:"#EFF6FF", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>👨‍⚕️</div>
            <div style={{ flex:1 }}>
              <p style={{ margin:0, fontSize:13, fontWeight:600, color:"#1E293B" }}>{doc}</p>
              <p style={{ margin:"2px 0 0", fontSize:11, color:"#94A3B8" }}>{docDocs.length} documento{docDocs.length>1?"s":""} · {docDocs[0].category}</p>
            </div>
          </div>
        );
      })}

      {/* Línea temporal resumen */}
      <p style={S.sectionTitle}>Actividad por periodo</p>
      {["2025","2024"].map(yr => {
        const yrDocs = mockDocs.filter(d => d.date.includes(yr));
        return (
          <div key={yr} style={{ display:"flex", alignItems:"center", gap:12, ...S.card }}>
            <span style={{ fontSize:13, fontWeight:700, color:BLUE, width:36 }}>{yr}</span>
            <div style={{ flex:1, height:6, background:"#F1F5F9", borderRadius:4, overflow:"hidden" }}>
              <div style={{ height:"100%", width:`${(yrDocs.length/totalDocs)*100}%`, background:BLUE, borderRadius:4 }}/>
            </div>
            <span style={{ fontSize:12, color:"#94A3B8", width:48, textAlign:"right" }}>{yrDocs.length} docs</span>
          </div>
        );
      })}
    </div>
  );
}

/* ════════════════════════════════
   SCREEN: DOC DETAIL
════════════════════════════════ */
function DocDetailScreen({ doc, onBack }) {
  const [tab, setTab]           = useState("resumen");
  const [trendKey, setTrendKey] = useState("hb");

  const trends = {
    hb:  { label:"Hemoglobina (g/dL)", ref:"12.0–16.0", max:16, data:[
      { date:"Mar 2025", val:11.2, low:true  },
      { date:"Sep 2024", val:11.8, low:true  },
      { date:"Feb 2024", val:12.4, low:false },
      { date:"Jun 2023", val:13.1, low:false },
    ]},
    leu: { label:"Leucocitos (k/µL)", ref:"4.5–11.0k", max:12, data:[
      { date:"Mar 2025", val:7.4, low:false },
      { date:"Sep 2024", val:8.1, low:false },
      { date:"Feb 2024", val:6.9, low:false },
      { date:"Jun 2023", val:7.2, low:false },
    ]},
    plt: { label:"Plaquetas (k/µL)", ref:"150–400k", max:450, data:[
      { date:"Mar 2025", val:245, low:false },
      { date:"Sep 2024", val:230, low:false },
      { date:"Feb 2024", val:260, low:false },
      { date:"Jun 2023", val:275, low:false },
    ]},
  };

  return (
    <div>
      <div style={{ background:`linear-gradient(135deg,#0F4C81,${BLUE})`, padding:"14px 16px 18px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
          <button onClick={onBack} style={{ background:"rgba(255,255,255,0.15)", border:"none", color:"#fff", borderRadius:8, padding:"5px 10px", fontSize:13, cursor:"pointer" }}>← Historia</button>
          <span style={{ background:"rgba(255,255,255,0.2)", color:"#fff", borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:600 }}>{doc.category}</span>
        </div>
        <p style={{ color:"#fff", fontSize:17, fontWeight:700, margin:"0 0 4px" }}>{doc.title}</p>
        <p style={{ color:"rgba(255,255,255,0.7)", fontSize:12, margin:0 }}>{doc.date} · {doc.doctor}</p>
      </div>

      <div style={{ display:"flex", background:"#fff", borderBottom:"1px solid #F1F5F9" }}>
        {["resumen","valores","tendencia","documento"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex:1, padding:"11px 4px", border:"none", cursor:"pointer", fontSize:11, fontWeight:600,
            background:"transparent", textTransform:"capitalize",
            color: tab===t ? BLUE : "#94A3B8",
            borderBottom: tab===t ? `2px solid ${BLUE}` : "2px solid transparent",
          }}>{t}</button>
        ))}
      </div>

      <div style={{ padding:"14px 16px 80px" }}>
        {tab === "resumen" && (
          <>
            <div style={{ background:"#EFF6FF", borderLeft:`3px solid ${BLUE}`, borderRadius:"0 10px 10px 0", padding:"10px 14px", marginBottom:14 }}>
              <p style={{ fontSize:13, color:"#0C447C", lineHeight:1.6, margin:0 }}>{doc.summary}</p>
            </div>
            <p style={S.sectionTitle}>Etiquetas</p>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:14 }}>
              {doc.tags.map(t => (
                <span key={t} style={{ background:"#F0FDF4", color:"#27500A", borderRadius:20, padding:"4px 12px", fontSize:12, fontWeight:600 }}>{t}</span>
              ))}
            </div>
            <p style={S.sectionTitle}>Documentos relacionados</p>
            {mockDocs.filter(d => d.id !== doc.id && d.tags.some(t => doc.tags.includes(t))).slice(0,3).map(r => (
              <div key={r.id} style={{ ...S.card, display:"flex", alignItems:"center", gap:10, cursor:"pointer" }}>
                <div style={{ width:10, height:10, borderRadius:"50%", background:r.color, flexShrink:0 }}/>
                <div style={{ flex:1 }}>
                  <p style={{ margin:0, fontSize:13, fontWeight:600, color:"#1E293B" }}>{r.title}</p>
                  <p style={{ margin:"2px 0 0", fontSize:11, color:"#94A3B8" }}>{r.date} · {r.doctor}</p>
                </div>
                <span style={{ fontSize:14, color:"#CBD5E1" }}>›</span>
              </div>
            ))}
          </>
        )}

        {tab === "valores" && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {[
              { label:"Hemoglobina", val:"11.2 g/dL", ref:"12.0–16.0", low:true  },
              { label:"Leucocitos",  val:"7,400 /µL", ref:"4,500–11,000", low:false },
              { label:"Plaquetas",   val:"245,000",   ref:"150k–400k",  low:false },
              { label:"Hematocrito", val:"33.8 %",    ref:"36–48%",     low:true  },
              { label:"VCM",         val:"82 fL",     ref:"80–100",     low:false },
              { label:"Neutrófilos", val:"62 %",      ref:"50–70%",     low:false },
            ].map(v => (
              <div key={v.label} style={{ background:"#fff", borderRadius:12, padding:12, border: v.low ? "1.5px solid #F09595" : "1.5px solid #C0DD97" }}>
                <p style={{ margin:"0 0 4px", fontSize:11, color:"#94A3B8", fontWeight:600 }}>{v.label}</p>
                <p style={{ margin:"0 0 2px", fontSize:16, fontWeight:700, color: v.low ? "#A32D2D" : "#3B6D11" }}>{v.val}</p>
                <p style={{ margin:0, fontSize:10, color:"#94A3B8" }}>Ref: {v.ref} {v.low ? "↓" : "✓"}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "tendencia" && (
          <>
            <div style={{ display:"flex", gap:8, marginBottom:14 }}>
              {[["hb","Hemoglobina"],["leu","Leucocitos"],["plt","Plaquetas"]].map(([k,l]) => (
                <button key={k} onClick={() => setTrendKey(k)} style={S.pill(trendKey===k)}>{l}</button>
              ))}
            </div>
            <p style={{ fontSize:12, color:"#64748B", margin:"0 0 14px" }}>{trends[trendKey].label} · ref {trends[trendKey].ref}</p>
            {trends[trendKey].data.map((d, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:10, paddingBottom:10, marginBottom:10, borderBottom:"1px solid #F1F5F9" }}>
                <span style={{ fontSize:11, color:"#94A3B8", width:68, flexShrink:0 }}>{d.date}</span>
                <div style={{ flex:1, height:6, background:"#F1F5F9", borderRadius:4, overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${(d.val/trends[trendKey].max)*100}%`, background: d.low ? "#E24B4A" : "#639922", borderRadius:4 }}/>
                </div>
                <span style={{ fontSize:12, fontWeight:700, color: d.low ? "#A32D2D" : "#3B6D11", width:50, textAlign:"right" }}>{d.val}</span>
                <span style={{ fontSize:12, width:14 }}>{d.low ? "↓" : "✓"}</span>
              </div>
            ))}
          </>
        )}

        {tab === "documento" && (
          <>
            <p style={S.sectionTitle}>Texto extraído por OCR</p>
            <div style={{ background:"#F8FAFC", borderRadius:12, padding:14, fontFamily:"monospace", fontSize:12, color:"#475569", lineHeight:1.8, border:"1px solid #E2E8F0" }}>
              <span style={{ color:"#94A3B8" }}>LABORATORIO CLÍNICO NORTE{"\n"}12/03/2025  08:34{"\n"}─────────────────{"\n"}</span>
              Paciente: <span style={{ background:"#FAEEDA", color:"#633806", borderRadius:3, padding:"0 3px" }}>JUAN PÉREZ</span>{"\n"}
              Médico: <span style={{ background:"#FAEEDA", color:"#633806", borderRadius:3, padding:"0 3px" }}>DRA. TORRES</span>{"\n\n"}
              CUADRO HEMÁTICO{"\n"}
              Hemoglobina: <span style={{ background:"#FECACA", color:"#7F1D1D", borderRadius:3, padding:"0 3px" }}>11.2 g/dL ↓</span>{"\n"}
              Hematocrito: <span style={{ background:"#FECACA", color:"#7F1D1D", borderRadius:3, padding:"0 3px" }}>33.8 % ↓</span>{"\n"}
              Leucocitos: 7.400 /µL{"\n"}
              Plaquetas: 245.000 /µL{"\n\n"}
              Obs: <span style={{ background:"#FAEEDA", color:"#633806", borderRadius:3, padding:"0 3px" }}>Anemia normocítica leve.</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ════════════════════════════════
   SCREEN: HISTORIA (buscador + resumen)
════════════════════════════════ */
function HistoriaScreen() {
  const [filter, setFilter]           = useState("todos");
  const [query, setQuery]             = useState("");
  const [searching, setSearching]     = useState(false);
  const [fabOpen, setFabOpen]         = useState(false);
  const [modal, setModal]             = useState(null);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [showResumen, setShowResumen] = useState(false);
  const [exportSel, setExportSel]     = useState(["exámenes","medicamentos","consultas"]);
  const [uploadStep, setUploadStep]   = useState(0);

  const categories = ["todos","exámenes","medicamentos","consultas","vacunas"];

  // Search logic
  const searchResults = query.trim().length > 1
    ? mockDocs.filter(d => {
        const q = query.toLowerCase();
        return (
          d.title.toLowerCase().includes(q)   ||
          d.doctor.toLowerCase().includes(q)  ||
          d.category.toLowerCase().includes(q)||
          d.summary.toLowerCase().includes(q) ||
          d.tags.some(t => t.toLowerCase().includes(q))
        );
      })
    : null;

  const filtered = filter === "todos" ? mockDocs : mockDocs.filter(d => d.category === filter);
  const grouped  = filtered.reduce((acc, doc) => {
    if (!acc[doc.month]) acc[doc.month] = [];
    acc[doc.month].push(doc);
    return acc;
  }, {});

  const toggleExport = (cat) =>
    setExportSel(s => s.includes(cat) ? s.filter(x => x !== cat) : [...s, cat]);

  const closeAll = () => { setFabOpen(false); setModal(null); setUploadStep(0); };

  if (selectedDoc) return <DocDetailScreen doc={selectedDoc} onBack={() => setSelectedDoc(null)} />;
  if (showResumen) return <ResumenGeneral onClose={() => setShowResumen(false)} />;

  // Highlight matching text
  const highlight = (text) => {
    if (!query.trim()) return text;
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <span style={{ background:"#FEF08A", color:"#713F12", borderRadius:2, padding:"0 2px" }}>{text.slice(idx, idx+query.length)}</span>
        {text.slice(idx+query.length)}
      </>
    );
  };

  return (
    <div style={{ position:"relative", minHeight:500 }}>
      {(fabOpen || modal) && (
        <div onClick={closeAll} style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.25)", zIndex:10 }}/>
      )}

      {/* Header */}
      <div style={{ background:`linear-gradient(135deg,#0F4C81,${BLUE})`, padding:"20px 16px 16px" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
          <div>
            <h2 style={{ color:"#fff", fontSize:20, fontWeight:800, margin:"0 0 2px" }}>Historia médica</h2>
            <p style={{ color:"rgba(255,255,255,0.7)", fontSize:12, margin:0 }}>{mockDocs.length} documentos</p>
          </div>
          <button onClick={() => setShowResumen(true)} style={{
            background:"rgba(255,255,255,0.2)", border:"none", color:"#fff",
            borderRadius:12, padding:"7px 13px", fontSize:12, fontWeight:600, cursor:"pointer",
            display:"flex", alignItems:"center", gap:6,
          }}>
            📊 Resumen
          </button>
        </div>

        {/* Buscador */}
        <div style={{ position:"relative" }}>
          <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", fontSize:15, pointerEvents:"none" }}>🔍</span>
          <input
            type="text"
            placeholder="Buscar diagnóstico, médico, examen..."
            value={query}
            onChange={e => { setQuery(e.target.value); setSearching(e.target.value.length > 0); }}
            style={{
              width:"100%", padding:"10px 36px 10px 38px",
              borderRadius:14, border:"none", fontSize:13,
              background:"rgba(255,255,255,0.15)",
              color:"#fff", outline:"none",
              boxSizing:"border-box",
            }}
          />
          {query.length > 0 && (
            <button onClick={() => { setQuery(""); setSearching(false); }} style={{
              position:"absolute", right:10, top:"50%", transform:"translateY(-50%)",
              background:"rgba(255,255,255,0.25)", border:"none", color:"#fff",
              borderRadius:"50%", width:20, height:20, fontSize:12,
              cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
            }}>✕</button>
          )}
        </div>
      </div>

      {/* Resultados de búsqueda */}
      {searchResults !== null ? (
        <div style={{ padding:"12px 16px 100px" }}>
          <p style={{ fontSize:12, color:"#94A3B8", margin:"0 0 12px", fontWeight:600 }}>
            {searchResults.length} resultado{searchResults.length !== 1 ? "s" : ""} para "{query}"
          </p>
          {searchResults.length === 0 ? (
            <div style={{ textAlign:"center", padding:"40px 20px" }}>
              <div style={{ fontSize:40, marginBottom:12 }}>🔍</div>
              <p style={{ fontSize:15, fontWeight:700, color:"#1E293B", margin:"0 0 6px" }}>Sin resultados</p>
              <p style={{ fontSize:13, color:"#94A3B8", margin:0 }}>Intenta con otro término como "anemia", "tensión" o el nombre del médico</p>
            </div>
          ) : (
            searchResults.map(doc => (
              <div key={doc.id} onClick={() => setSelectedDoc(doc)}
                style={{ ...S.card, cursor:"pointer" }}>
                <div style={{ display:"flex", alignItems:"flex-start", gap:10, marginBottom:6 }}>
                  <div style={{ width:10, height:10, borderRadius:"50%", background:doc.color, flexShrink:0, marginTop:4 }}/>
                  <div style={{ flex:1 }}>
                    <p style={{ margin:0, fontSize:13, fontWeight:700, color:"#1E293B" }}>{highlight(doc.title)}</p>
                    <p style={{ margin:"2px 0 0", fontSize:11, color:"#94A3B8" }}>{doc.date} · {highlight(doc.doctor)}</p>
                  </div>
                  <span style={{ fontSize:11, background:`${doc.color}18`, color:doc.color, borderRadius:8, padding:"2px 8px", fontWeight:600, whiteSpace:"nowrap" }}>{doc.category}</span>
                </div>
                <p style={{ fontSize:12, color:"#64748B", margin:"0 0 8px 20px", lineHeight:1.5 }}>{highlight(doc.summary)}</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginLeft:20 }}>
                  {doc.tags.filter(t => t.toLowerCase().includes(query.toLowerCase())).map(t => (
                    <span key={t} style={{ background:"#FEF9C3", color:"#713F12", borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:600 }}>{t}</span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* Vista normal */
        <>
          <div style={{ display:"flex", gap:8, padding:"12px 16px 0", overflowX:"auto" }}>
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)} style={S.pill(filter===c)}>
                {c.charAt(0).toUpperCase()+c.slice(1)}
              </button>
            ))}
          </div>

          <div style={{ padding:"12px 16px 120px" }}>
            {Object.entries(grouped).map(([month, docs]) => (
              <div key={month}>
                <p style={S.sectionTitle}>{month}</p>
                {docs.map(doc => (
                  <div key={doc.id} onClick={() => setSelectedDoc(doc)}
                    style={{ ...S.card, display:"flex", alignItems:"center", gap:10, cursor:"pointer" }}>
                    <div style={{ width:10, height:10, borderRadius:"50%", background:doc.color, flexShrink:0 }}/>
                    <div style={{ flex:1 }}>
                      <p style={{ margin:0, fontSize:13, fontWeight:600, color:"#1E293B" }}>{doc.title}</p>
                      <p style={{ margin:"2px 0 0", fontSize:11, color:"#94A3B8" }}>{doc.date} · {doc.doctor}</p>
                    </div>
                    <span style={{ fontSize:14, color:"#CBD5E1" }}>›</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── FAB ── */}
      <div style={{ position:"absolute", bottom:80, right:16, zIndex:20, display:"flex", flexDirection:"column", alignItems:"flex-end", gap:12 }}>
        {fabOpen && (
          <>
            <div onClick={() => { setFabOpen(false); setModal("export"); }}
              style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }}>
              <span style={{ background:"#fff", borderRadius:10, padding:"7px 14px", fontSize:12, fontWeight:600, color:"#1E293B", boxShadow:"0 2px 12px rgba(0,0,0,0.15)" }}>Exportar PDF</span>
              <div style={{ width:46, height:46, borderRadius:"50%", background:"#639922", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:20, boxShadow:"0 4px 14px rgba(0,0,0,0.2)", flexShrink:0 }}>↓</div>
            </div>
            <div onClick={() => { setFabOpen(false); setModal("upload"); }}
              style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }}>
              <span style={{ background:"#fff", borderRadius:10, padding:"7px 14px", fontSize:12, fontWeight:600, color:"#1E293B", boxShadow:"0 2px 12px rgba(0,0,0,0.15)" }}>Subir documento</span>
              <div style={{ width:46, height:46, borderRadius:"50%", background:"#378ADD", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:24, boxShadow:"0 4px 14px rgba(0,0,0,0.2)", flexShrink:0 }}>+</div>
            </div>
          </>
        )}
        <button onClick={() => setFabOpen(!fabOpen)} style={{
          width:56, height:56, borderRadius:"50%", border:"none", cursor:"pointer",
          background: fabOpen ? "#475569" : BLUE,
          color:"#fff", fontSize:28, fontWeight:300,
          boxShadow:"0 4px 20px rgba(15,76,129,0.45)",
          transform: fabOpen ? "rotate(45deg)" : "rotate(0deg)",
          transition:"all 0.2s", display:"flex", alignItems:"center", justifyContent:"center",
        }}>+</button>
      </div>

      {/* Modal: Subir */}
      {modal === "upload" && (
        <div style={{ position:"absolute", bottom:0, left:0, right:0, zIndex:30, background:"#fff", borderRadius:"24px 24px 0 0", padding:"20px 16px 32px" }}>
          <div style={{ width:36, height:4, background:"#E2E8F0", borderRadius:2, margin:"0 auto 16px" }}/>
          {uploadStep === 0 && (
            <>
              <p style={{ fontSize:16, fontWeight:700, color:"#1E293B", margin:"0 0 4px" }}>Subir documento</p>
              <p style={{ fontSize:12, color:"#94A3B8", margin:"0 0 16px" }}>¿Cómo quieres agregarlo?</p>
              {[
                { icon:"📷", title:"Tomar foto",           sub:"Apunta la cámara al documento", bg:"#EFF6FF" },
                { icon:"📎", title:"Subir PDF",             sub:"Desde tu galería o archivos",   bg:"#F0FDF4" },
                { icon:"✍️", title:"Ingresar manualmente",  sub:"Escribe los datos del documento",bg:"#FEFCE8" },
              ].map(o => (
                <div key={o.title} onClick={() => setUploadStep(1)}
                  style={{ display:"flex", alignItems:"center", gap:12, border:"1px solid #F1F5F9", borderRadius:14, padding:"14px 16px", marginBottom:10, cursor:"pointer" }}>
                  <div style={{ width:40, height:40, borderRadius:12, background:o.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{o.icon}</div>
                  <div>
                    <p style={{ margin:0, fontSize:14, fontWeight:600, color:"#1E293B" }}>{o.title}</p>
                    <p style={{ margin:"2px 0 0", fontSize:11, color:"#94A3B8" }}>{o.sub}</p>
                  </div>
                </div>
              ))}
            </>
          )}
          {uploadStep === 1 && (
            <>
              <p style={{ fontSize:16, fontWeight:700, color:"#1E293B", margin:"0 0 4px" }}>¿Qué tipo de documento?</p>
              <p style={{ fontSize:12, color:"#94A3B8", margin:"0 0 16px" }}>Ayuda a Histomed a clasificarlo</p>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                {[
                  { emoji:"💊", label:"Fórmula médica"   },
                  { emoji:"🧪", label:"Resultado examen"  },
                  { emoji:"📋", label:"Incapacidad"       },
                  { emoji:"💉", label:"Vacuna"            },
                  { emoji:"🏥", label:"Historia clínica"  },
                  { emoji:"📄", label:"Otro"              },
                ].map(t => (
                  <div key={t.label} onClick={() => setUploadStep(2)}
                    style={{ background:"#F8FAFC", border:"1px solid #E2E8F0", borderRadius:14, padding:"14px 10px", textAlign:"center", cursor:"pointer" }}>
                    <div style={{ fontSize:24, marginBottom:6 }}>{t.emoji}</div>
                    <p style={{ margin:0, fontSize:12, fontWeight:600, color:"#374151" }}>{t.label}</p>
                  </div>
                ))}
              </div>
            </>
          )}
          {uploadStep === 2 && (
            <div style={{ textAlign:"center", padding:"20px 0" }}>
              <div style={{ fontSize:44, marginBottom:12 }}>⚙️</div>
              <p style={{ fontSize:16, fontWeight:700, color:"#1E293B", margin:"0 0 8px" }}>Procesando con OCR</p>
              <p style={{ fontSize:13, color:"#64748B", margin:"0 0 20px" }}>Extrayendo datos del documento...</p>
              <div style={{ height:6, background:"#E2E8F0", borderRadius:4, overflow:"hidden", marginBottom:20 }}>
                <div style={{ height:"100%", width:"70%", background:BLUE, borderRadius:4 }}/>
              </div>
              <button onClick={closeAll} style={{ padding:"12px 28px", borderRadius:12, border:"none", background:BLUE, color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer" }}>
                Ver resultado
              </button>
            </div>
          )}
        </div>
      )}

      {/* Modal: Exportar */}
      {modal === "export" && (
        <div style={{ position:"absolute", bottom:0, left:0, right:0, zIndex:30, background:"#fff", borderRadius:"24px 24px 0 0", padding:"20px 16px 32px" }}>
          <div style={{ width:36, height:4, background:"#E2E8F0", borderRadius:2, margin:"0 auto 16px" }}/>
          <p style={{ fontSize:16, fontWeight:700, color:"#1E293B", margin:"0 0 4px" }}>Exportar historia</p>
          <p style={{ fontSize:12, color:"#94A3B8", margin:"0 0 16px" }}>Selecciona qué incluir en el PDF</p>
          {[
            { cat:"exámenes",     label:"Exámenes de laboratorio", count:8,  color:"#378ADD" },
            { cat:"medicamentos", label:"Fórmulas médicas",        count:6,  color:"#639922" },
            { cat:"consultas",    label:"Consultas",               count:5,  color:"#BA7517" },
            { cat:"vacunas",      label:"Vacunas",                 count:3,  color:"#7F77DD" },
          ].map(item => (
            <div key={item.cat} onClick={() => toggleExport(item.cat)}
              style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 0", borderBottom:"1px solid #F1F5F9", cursor:"pointer" }}>
              <div style={{ width:22, height:22, borderRadius:7, display:"flex", alignItems:"center", justifyContent:"center", background: exportSel.includes(item.cat) ? item.color : "#F1F5F9", fontSize:12, color:"#fff" }}>
                {exportSel.includes(item.cat) ? "✓" : ""}
              </div>
              <span style={{ flex:1, fontSize:14, fontWeight:600, color:"#374151" }}>{item.label}</span>
              <span style={{ fontSize:11, color:"#94A3B8" }}>{item.count} docs</span>
            </div>
          ))}
          <div style={{ marginTop:14 }}>
            <p style={{ fontSize:12, fontWeight:600, color:"#374151", margin:"0 0 8px" }}>Rango de fechas</p>
            <div style={{ display:"flex", gap:8 }}>
              {["1 mes","3 meses","6 meses","Todo"].map((r,i) => (
                <button key={r} style={{ flex:1, padding:"8px 4px", borderRadius:10, border:"1px solid #E2E8F0", background: i===3 ? BLUE : "#fff", color: i===3 ? "#fff" : "#64748B", fontSize:11, fontWeight:600, cursor:"pointer" }}>{r}</button>
              ))}
            </div>
          </div>
          <button onClick={closeAll} style={{ width:"100%", marginTop:16, padding:14, borderRadius:14, border:"none", background:`linear-gradient(135deg,#0F4C81,${BLUE})`, color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer" }}>
            📄 Generar PDF
          </button>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════
   SCREEN: HOME
════════════════════════════════ */
function HomeScreen() {
  return (
    <div style={{ paddingBottom:20 }}>
      <div style={{ background:`linear-gradient(135deg,#0F4C81,${BLUE})`, padding:"32px 20px 48px", borderRadius:"0 0 32px 32px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-30, right:-30, width:120, height:120, borderRadius:"50%", background:"rgba(255,255,255,0.07)" }}/>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16 }}>
          <div style={{ width:32, height:32, borderRadius:10, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🏥</div>
          <span style={{ color:"#fff", fontSize:18, fontWeight:800 }}>Histomed</span>
        </div>
        <p style={{ color:"rgba(255,255,255,0.75)", fontSize:13, margin:"0 0 4px" }}>Bienvenido/a</p>
        <h2 style={{ color:"#fff", fontSize:22, margin:"0 0 6px", fontWeight:700 }}>Juan Pérez</h2>
        <p style={{ color:"rgba(255,255,255,0.6)", fontSize:12, margin:0 }}>Cédula: 1.023.456.789 · O+</p>
      </div>
      <div style={{ display:"flex", gap:12, padding:"0 16px", marginTop:-24, marginBottom:20 }}>
        {[
          { label:"Documentos",   value:mockDocs.length, color:"#378ADD" },
          { label:"Medicamentos", value:mockMeds.filter(m=>m.active).length, color:"#639922" },
          { label:"Citas",        value:mockAppts.filter(a=>a.upcoming).length, color:"#BA7517" },
        ].map(s => (
          <div key={s.label} style={{ flex:1, background:"#fff", borderRadius:16, padding:"14px 10px", textAlign:"center", boxShadow:"0 4px 20px rgba(0,0,0,0.1)" }}>
            <div style={{ fontSize:24, fontWeight:800, color:s.color }}>{s.value}</div>
            <div style={{ fontSize:11, color:"#64748B", marginTop:2 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <div style={{ padding:"0 16px" }}>
        <div style={{ background:"linear-gradient(135deg,#EFF6FF,#DBEAFE)", border:"1px solid #BFDBFE", borderRadius:16, padding:"14px 16px", marginBottom:16 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div>
              <p style={{ fontSize:11, color:BLUE, margin:"0 0 4px", fontWeight:600, textTransform:"uppercase", letterSpacing:1 }}>Próxima cita</p>
              <p style={{ fontSize:15, fontWeight:700, color:"#1E3A5F", margin:"0 0 2px" }}>Cardiología — control</p>
              <p style={{ fontSize:12, color:"#64748B", margin:0 }}>15 Abr · 10:30 · Dr. Ramírez</p>
            </div>
            <div style={{ background:BLUE, color:"#fff", borderRadius:12, padding:"8px 12px", fontSize:11, fontWeight:600 }}>14 días</div>
          </div>
        </div>
        <p style={S.sectionTitle}>Medicamentos activos</p>
        {mockMeds.filter(m => m.active).map(med => (
          <div key={med.id} style={{ ...S.card, display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:40, height:40, borderRadius:12, background:"#DCFCE7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>💊</div>
            <div style={{ flex:1 }}>
              <p style={{ margin:0, fontSize:14, fontWeight:600, color:"#1E293B" }}>{med.name} <span style={{ fontWeight:400, color:"#64748B" }}>{med.dose}</span></p>
              <p style={{ margin:"2px 0 0", fontSize:12, color:"#94A3B8" }}>{med.freq} · {med.time}</p>
            </div>
            <span style={{ fontSize:18 }}>🔔</span>
          </div>
        ))}
        <p style={S.sectionTitle}>Recientes</p>
        {mockDocs.slice(0, 3).map(doc => (
          <div key={doc.id} style={{ ...S.card, display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:8, borderRadius:4, alignSelf:"stretch", background:doc.color, minHeight:36 }}/>
            <div style={{ flex:1 }}>
              <p style={{ margin:0, fontSize:13, fontWeight:600, color:"#1E293B" }}>{doc.title}</p>
              <p style={{ margin:"2px 0 0", fontSize:11, color:"#94A3B8" }}>{doc.date} · {doc.doctor}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════
   SCREEN: MEDICAMENTOS
════════════════════════════════ */
function MedsScreen() {
  const [active, setActive] = useState(true);
  return (
    <div style={{ padding:"20px 16px 80px" }}>
      <h2 style={{ fontSize:20, fontWeight:800, color:"#1E293B", margin:"0 0 4px" }}>Medicamentos</h2>
      <p style={{ fontSize:13, color:"#94A3B8", margin:"0 0 16px" }}>Seguimiento de tratamientos</p>
      <div style={{ display:"flex", gap:8, marginBottom:20 }}>
        {[true,false].map(a => (
          <button key={String(a)} onClick={() => setActive(a)} style={{ flex:1, padding:9, borderRadius:12, border:"none", cursor:"pointer", fontSize:13, fontWeight:600, background: active===a ? BLUE : "#F1F5F9", color: active===a ? "#fff" : "#64748B" }}>
            {a ? "Activos" : "Historial"}
          </button>
        ))}
      </div>
      {mockMeds.filter(m => m.active === active).map(med => (
        <div key={med.id} style={{ background:"#fff", borderRadius:18, padding:16, marginBottom:12, boxShadow:"0 2px 16px rgba(0,0,0,0.07)", border:"1px solid #F1F5F9" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
            <div style={{ width:48, height:48, borderRadius:14, background: med.active ? "#DCFCE7" : "#F1F5F9", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>💊</div>
            <div style={{ flex:1 }}>
              <p style={{ margin:0, fontSize:16, fontWeight:700, color:"#1E293B" }}>{med.name}</p>
              <p style={{ margin:"2px 0 0", fontSize:13, color:"#64748B" }}>{med.dose}</p>
            </div>
            <div style={{ width:10, height:10, borderRadius:"50%", background: med.active ? "#10B981" : "#CBD5E1" }}/>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            {[{ label:"Frecuencia", value:med.freq },{ label:"Horario", value:med.time }].map(item => (
              <div key={item.label} style={{ flex:1, background:"#F8FAFC", borderRadius:10, padding:"8px 10px" }}>
                <p style={{ margin:0, fontSize:10, color:"#94A3B8", fontWeight:600, textTransform:"uppercase" }}>{item.label}</p>
                <p style={{ margin:"2px 0 0", fontSize:12, fontWeight:600, color:"#374151" }}>{item.value}</p>
              </div>
            ))}
          </div>
          {med.active && (
            <button style={{ width:"100%", marginTop:10, padding:9, borderRadius:10, border:"none", cursor:"pointer", background:"#EFF6FF", color:"#2563EB", fontSize:12, fontWeight:600 }}>
              🔔 Configurar recordatorio
            </button>
          )}
        </div>
      ))}
      <button style={{ width:"100%", padding:14, borderRadius:16, border:"2px dashed #CBD5E1", background:"transparent", color:"#64748B", fontSize:14, fontWeight:600, cursor:"pointer" }}>
        + Agregar medicamento
      </button>
    </div>
  );
}

/* ════════════════════════════════
   SCREEN: CITAS
════════════════════════════════ */
function CitasScreen() {
  return (
    <div style={{ padding:"20px 16px 80px" }}>
      <h2 style={{ fontSize:20, fontWeight:800, color:"#1E293B", margin:"0 0 4px" }}>Citas médicas</h2>
      <p style={{ fontSize:13, color:"#94A3B8", margin:"0 0 16px" }}>Agenda y seguimiento</p>
      <p style={S.sectionTitle}>Próximas</p>
      {mockAppts.filter(a => a.upcoming).map(appt => (
        <div key={appt.id} style={{ background:"linear-gradient(135deg,#EFF6FF,#DBEAFE)", border:"1px solid #BFDBFE", borderRadius:16, padding:"14px 16px", marginBottom:12 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
            <div>
              <p style={{ margin:"0 0 4px", fontSize:15, fontWeight:700, color:"#1E3A5F" }}>{appt.title}</p>
              <p style={{ margin:"0 0 2px", fontSize:12, color:BLUE, fontWeight:600 }}>📅 {appt.date} · {appt.time}</p>
              <p style={{ margin:0, fontSize:11, color:"#64748B" }}>{appt.doctor} · {appt.place}</p>
            </div>
            <button style={{ background:BLUE, color:"#fff", border:"none", borderRadius:10, padding:"6px 12px", fontSize:11, fontWeight:600, cursor:"pointer" }}>Ver</button>
          </div>
        </div>
      ))}
      <p style={S.sectionTitle}>Pasadas</p>
      {mockAppts.filter(a => !a.upcoming).map(appt => (
        <div key={appt.id} style={{ background:"#fff", border:"1px solid #F1F5F9", borderRadius:16, padding:"14px 16px", marginBottom:12, opacity:0.7 }}>
          <p style={{ margin:"0 0 2px", fontSize:14, fontWeight:600, color:"#475569" }}>{appt.title}</p>
          <p style={{ margin:0, fontSize:12, color:"#94A3B8" }}>{appt.date} · {appt.doctor}</p>
        </div>
      ))}
      <button style={{ width:"100%", padding:14, borderRadius:16, border:"none", background:BLUE, color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer" }}>
        + Agendar nueva cita
      </button>
    </div>
  );
}

/* ════════════════════════════════
   ROOT APP
════════════════════════════════ */
const NAV = [
  { key:"home",     label:"Inicio",       icon:"🏠" },
  { key:"historia", label:"Historia",     icon:"📋" },
  { key:"meds",     label:"Medicamentos", icon:"💊" },
  { key:"citas",    label:"Citas",        icon:"📅" },
];

export default function App() {
  const [screen, setScreen] = useState("home");
  const screens = { home:HomeScreen, historia:HistoriaScreen, meds:MedsScreen, citas:CitasScreen };
  const Screen  = screens[screen];
  const darkBar = screen === "home" || screen === "historia";

  return (
    <div style={{ minHeight:"100vh", background:"#E8EDF2", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Georgia, serif", padding:"20px 0" }}>
      <div style={{ width:375, background:"#F8FAFC", borderRadius:48, overflow:"hidden", boxShadow:"0 30px 80px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,0,0,0.1)", position:"relative", minHeight:720, display:"flex", flexDirection:"column" }}>
        <div style={{ position:"absolute", top:0, left:"50%", transform:"translateX(-50%)", width:120, height:30, background:"#1a1a1a", borderRadius:"0 0 20px 20px", zIndex:10 }}/>
        <div style={{ height:44, background: darkBar ? "#0F4C81" : "#F8FAFC", display:"flex", alignItems:"flex-end", justifyContent:"space-between", padding:"0 20px 6px" }}>
          <span style={{ fontSize:12, fontWeight:700, color: darkBar ? "#fff" : "#1E293B" }}>9:41</span>
          <span style={{ fontSize:12, color: darkBar ? "rgba(255,255,255,0.8)" : "#64748B" }}>●●● 📶 🔋</span>
        </div>
        <div style={{ flex:1, overflowY:"auto", paddingBottom:72 }}>
          <Screen />
        </div>
        <div style={{ position:"absolute", bottom:0, left:0, right:0, background:"rgba(255,255,255,0.97)", backdropFilter:"blur(10px)", borderTop:"1px solid #E2E8F0", display:"flex", padding:"8px 0 16px", zIndex:5 }}>
          {NAV.map(n => (
            <button key={n.key} onClick={() => setScreen(n.key)} style={{ flex:1, border:"none", background:"transparent", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:3, padding:"4px 0", color: screen===n.key ? BLUE : "#94A3B8" }}>
              <span style={{ fontSize:20, transform: screen===n.key ? "scale(1.15)" : "scale(1)", transition:"transform 0.2s" }}>{n.icon}</span>
              <span style={{ fontSize:9, fontWeight: screen===n.key ? 700 : 500 }}>{n.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}