// ═══════════════════════════════════════════════════════════
//  GRAFICADOR DE LÍNEAS 
// ═══════════════════════════════════════════════════════════

// ─── Estado global ─────────────────────────────────────────
let series = [];   // [{ name, data:[], color, width, style }]

// ─── Obtener referencias a elementos del DOM ───────────────
const dataInput = document.getElementById('dataInput');
const seriesName = document.getElementById('seriesName');
const lineColor = document.getElementById('lineColor');
const lineWidth = document.getElementById('lineWidth');
const lineStyle = document.getElementById('lineStyle');
const btnAgregar = document.getElementById('btnAgregar');
const btnLimpiar = document.getElementById('btnLimpiar');
const btnExportar = document.getElementById('btnExportar');
const seriesList = document.getElementById('seriesList');
const canvas = document.getElementById('chart');
const tooltip = document.getElementById('tooltip');

// ─── Función para agregar serie ────────────────────────────
function addSeries() {
  const raw = dataInput.value;
  const name = seriesName.value.trim() || `Serie ${series.length + 1}`;
  const color = lineColor.value;
  const lw = parseInt(lineWidth.value);
  const ls = lineStyle.value;

  // Procesar datos
  const data = raw.split(',')
    .map(v => parseFloat(v.trim()))
    .filter(v => !isNaN(v));

  // Validación
  if (data.length < 2) {
    alert('⚠️ Ingresa al menos 2 valores numéricos separados por coma.');
    return;
  }

  // Agregar serie
  series.push({ 
    name, 
    data, 
    color, 
    width: lw, 
    style: ls 
  });

  // Limpiar campos
  dataInput.value = '';
  seriesName.value = '';

  // Actualizar interfaz
  renderBadges();
  drawChart();
}

// ─── Renderizar badges de series ───────────────────────────
function renderBadges() {
  if (!seriesList) return;
  
  seriesList.innerHTML = '';
  
  series.forEach((s, i) => {
    const badge = document.createElement('div');
    badge.className = 'series-badge';
    badge.innerHTML = `
      <span class="dot" style="background: ${s.color}"></span>
      <span>${escapeHtml(s.name)} (${s.data.length} pts)</span>
      <span class="del" data-index="${i}">✕</span>
    `;
    
    // Evento para eliminar
    const delBtn = badge.querySelector('.del');
    delBtn.addEventListener('click', () => removeSeries(i));
    
    seriesList.appendChild(badge);
  });
}

// ─── Eliminar serie ────────────────────────────────────────
function removeSeries(index) {
  series.splice(index, 1);
  renderBadges();
  drawChart();
}

// ─── Limpiar todas las series ──────────────────────────────
function clearAll() {
  series = [];
  renderBadges();
  drawChart();
}

// ─── Dibujar gráfico completo ──────────────────────────────
function drawChart() {
  if (!canvas) return;
  
  // Configurar dimensiones reales del canvas
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  
  const PAD = { top: 30, right: 30, bottom: 50, left: 55 };
  const chartW = W - PAD.left - PAD.right;
  const chartH = H - PAD.top - PAD.bottom;
  
  // Limpiar canvas
  ctx.clearRect(0, 0, W, H);
  
  // Fondo interior
  ctx.fillStyle = '#0c1220';
  ctx.fillRect(PAD.left, PAD.top, chartW, chartH);
  
  // Si no hay series, mostrar mensaje
  if (series.length === 0) {
    ctx.fillStyle = '#334155';
    ctx.font = '14px Segoe UI';
    ctx.textAlign = 'center';
    ctx.fillText('Agrega una serie para visualizar el gráfico', W / 2, H / 2);
    drawAxes(ctx, PAD, chartW, chartH, 0, 100, 5);
    return;
  }
  
  // Calcular rango global de valores
  let minVal = Infinity, maxVal = -Infinity, maxLen = 0;
  series.forEach(s => {
    s.data.forEach(v => {
      if (v < minVal) minVal = v;
      if (v > maxVal) maxVal = v;
    });
    if (s.data.length > maxLen) maxLen = s.data.length;
  });
  
  // Añadir márgenes
  const range = maxVal - minVal || 1;
  minVal -= range * 0.1;
  maxVal += range * 0.1;
  
  // Dibujar grilla y ejes
  drawGrid(ctx, PAD, chartW, chartH, minVal, maxVal);
  drawAxes(ctx, PAD, chartW, chartH, minVal, maxVal, maxLen);
  
  // Dibujar cada serie
  series.forEach(s => {
    const stepX = chartW / (s.data.length - 1 || 1);
    
    // Área bajo la curva (relleno suave)
    ctx.beginPath();
    s.data.forEach((v, i) => {
      const x = PAD.left + i * stepX;
      const y = PAD.top + chartH - ((v - minVal) / (maxVal - minVal)) * chartH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.lineTo(PAD.left + (s.data.length - 1) * stepX, PAD.top + chartH);
    ctx.lineTo(PAD.left, PAD.top + chartH);
    ctx.closePath();
    ctx.fillStyle = s.color + '22';
    ctx.fill();
    
    // Configurar estilo de línea
    ctx.beginPath();
    ctx.strokeStyle = s.color;
    ctx.lineWidth = s.width;
    ctx.lineJoin = 'round';
    
    if (s.style === 'dashed') ctx.setLineDash([10, 5]);
    else if (s.style === 'dotted') ctx.setLineDash([2, 6]);
    else ctx.setLineDash([]);
    
    // Dibujar línea principal
    s.data.forEach((v, i) => {
      const x = PAD.left + i * stepX;
      const y = PAD.top + chartH - ((v - minVal) / (maxVal - minVal)) * chartH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Dibujar puntos
    s.data.forEach((v, i) => {
      const x = PAD.left + i * stepX;
      const y = PAD.top + chartH - ((v - minVal) / (maxVal - minVal)) * chartH;
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.fill();
      ctx.strokeStyle = '#0c1220';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
  });
  
  // Dibujar leyenda
  drawLegend(ctx, W, PAD);
}

// ─── Dibujar grilla ────────────────────────────────────────
function drawGrid(ctx, PAD, chartW, chartH, minVal, maxVal) {
  const ticks = 6;
  ctx.strokeStyle = '#1e3a5f';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  
  for (let i = 0; i <= ticks; i++) {
    const y = PAD.top + (chartH / ticks) * i;
    ctx.beginPath();
    ctx.moveTo(PAD.left, y);
    ctx.lineTo(PAD.left + chartW, y);
    ctx.stroke();
  }
  
  ctx.setLineDash([]);
}

// ─── Dibujar ejes y etiquetas ──────────────────────────────
function drawAxes(ctx, PAD, chartW, chartH, minVal, maxVal, maxLen) {
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([]);
  
  // Eje Y
  ctx.beginPath();
  ctx.moveTo(PAD.left, PAD.top);
  ctx.lineTo(PAD.left, PAD.top + chartH);
  ctx.stroke();
  
  // Eje X
  ctx.beginPath();
  ctx.moveTo(PAD.left, PAD.top + chartH);
  ctx.lineTo(PAD.left + chartW, PAD.top + chartH);
  ctx.stroke();
  
  // Etiquetas Y
  const ticks = 6;
  ctx.fillStyle = '#94a3b8';
  ctx.font = '11px Segoe UI';
  ctx.textAlign = 'right';
  
  for (let i = 0; i <= ticks; i++) {
    const val = maxVal - ((maxVal - minVal) / ticks) * i;
    const y = PAD.top + (chartH / ticks) * i;
    ctx.fillText(val.toFixed(1), PAD.left - 8, y + 4);
  }
  
  // Etiquetas X
  ctx.textAlign = 'center';
  ctx.fillStyle = '#94a3b8';
  
  if (maxLen > 0) {
    const step = chartW / (maxLen - 1 || 1);
    for (let i = 0; i < maxLen; i++) {
      const x = PAD.left + i * step;
      ctx.fillText(i + 1, x, PAD.top + chartH + 18);
    }
  }
  
  // Títulos de ejes
  ctx.fillStyle = '#64748b';
  ctx.font = '12px Segoe UI';
  ctx.textAlign = 'center';
  ctx.fillText('Puntos de datos', PAD.left + chartW / 2, PAD.top + chartH + 40);
  
  ctx.save();
  ctx.translate(14, PAD.top + chartH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText('Valor', 0, 0);
  ctx.restore();
}

// ─── Dibujar leyenda ───────────────────────────────────────
function drawLegend(ctx, W, PAD) {
  let lx = PAD.left + 10;
  let ly = PAD.top + 14;
  
  series.forEach(s => {
    ctx.beginPath();
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 2.5;
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx + 24, ly);
    ctx.stroke();
    
    ctx.fillStyle = s.color;
    ctx.arc(lx + 12, ly, 3, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '11px Segoe UI';
    ctx.textAlign = 'left';
    ctx.fillText(s.name, lx + 30, ly + 4);
    
    lx += ctx.measureText(s.name).width + 70;
  });
}

// ─── Tooltip interactivo ───────────────────────────────────
function handleTooltip(e) {
  if (series.length === 0) {
    tooltip.style.display = 'none';
    return;
  }
  
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const mx = (e.clientX - rect.left) * scaleX;
  
  const PAD = { top: 30, right: 30, bottom: 50, left: 55 };
  const chartW = canvas.width - PAD.left - PAD.right;
  
  let html = '<strong style="color:#93c5fd">📊 Valores</strong><br>';
  let found = false;
  
  series.forEach(s => {
    const stepX = chartW / (s.data.length - 1 || 1);
    const idx = Math.round((mx - PAD.left) / stepX);
    
    if (idx >= 0 && idx < s.data.length) {
      html += `<span style="color:${s.color}">● ${escapeHtml(s.name)}:</span> ${s.data[idx]}<br>`;
      found = true;
    }
  });
  
  if (found) {
    tooltip.innerHTML = html;
    tooltip.style.display = 'block';
    tooltip.style.left = (e.clientX + 15) + 'px';
    tooltip.style.top = (e.clientY - 30) + 'px';
  } else {
    tooltip.style.display = 'none';
  }
}

// ─── Exportar gráfico como imagen ──────────────────────────
function downloadChart() {
  try {
    const link = document.createElement('a');
    link.download = 'grafico_lineas.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    
    const toast = document.createElement('div');
    toast.textContent = '✅ Gráfico exportado exitosamente';
    toast.style.cssText = 'position:fixed; bottom:20px; left:50%; transform:translateX(-50%); background:#22c55e; color:white; padding:10px 20px; border-radius:8px; z-index:1000; font-size:0.85rem;';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
  } catch (err) {
    alert('❌ Error al exportar: ' + err.message);
  }
}

// ─── Utilidad: escapar HTML ────────────────────────────────
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ─── Redibujar al redimensionar ventana ────────────────────
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => drawChart(), 100);
});

// ─── Eventos ───────────────────────────────────────────────
if (btnAgregar) btnAgregar.addEventListener('click', addSeries);
if (btnLimpiar) btnLimpiar.addEventListener('click', clearAll);
if (btnExportar) btnExportar.addEventListener('click', downloadChart);

if (canvas) {
  canvas.addEventListener('mousemove', handleTooltip);
  canvas.addEventListener('mouseleave', () => {
    if (tooltip) tooltip.style.display = 'none';
  });
}

// ─── Datos de ejemplo al cargar ───────────────────────────
window.addEventListener('load', () => {
  series = [
    { name: 'Ventas', data: [20, 45, 30, 70, 55, 80, 60], color: '#3b82f6', width: 2.5, style: 'solid' },
    { name: 'Gastos', data: [15, 35, 50, 40, 65, 45, 70], color: '#f59e0b', width: 2.5, style: 'solid' },
  ];
  renderBadges();
  drawChart();
});