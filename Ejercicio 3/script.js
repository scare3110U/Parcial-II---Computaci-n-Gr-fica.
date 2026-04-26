// ═══════════════════════════════════════════════════════════
//  VETCARE PLUS - INTERACTIVIDAD COMPLETA
// ═══════════════════════════════════════════════════════════

// ───────────────────────────────────────────────────────────
// 1. ALERTA PROMOCIONAL (aparece a los 3 segundos)
// ───────────────────────────────────────────────────────────
setTimeout(() => {
  const alerta = document.getElementById('alertaPromo');
  if (alerta) alerta.style.display = 'block';
}, 3000);

// ───────────────────────────────────────────────────────────
// 2. BOTÓN SCROLL TOP (aparece al hacer scroll)
// ───────────────────────────────────────────────────────────
const scrollBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  if (scrollBtn) {
    scrollBtn.style.display = window.scrollY > 400 ? 'flex' : 'none';
  }
});

// ───────────────────────────────────────────────────────────
// 3. FUNCIÓN PARA SELECCIONAR PLANES
// ───────────────────────────────────────────────────────────
function seleccionarPlan(plan) {
  const toast = document.createElement('div');
  toast.className = 'position-fixed top-0 start-50 translate-middle-x mt-3 px-4 py-2 rounded-pill text-white fw-bold';
  toast.style.cssText = 'background: var(--verde); z-index: 9999; font-family: Nunito; box-shadow: 0 4px 20px rgba(0,0,0,0.2); transition: opacity 0.5s;';
  toast.textContent = `✅ Plan ${plan} seleccionado — ¡Agenda tu cita!`;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 600);
  }, 2500);
  
  setTimeout(() => {
    const citasSection = document.getElementById('citas');
    if (citasSection) {
      citasSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, 400);
}

// ───────────────────────────────────────────────────────────
// 4. FUNCIÓN PARA ENVIAR FORMULARIO (con validación)
// ───────────────────────────────────────────────────────────
function enviarFormulario() {
  const nombre = document.getElementById('nombre')?.value.trim() || '';
  const correo = document.getElementById('correo')?.value.trim() || '';
  const mascota = document.getElementById('mascota')?.value || '';
  const telefono = document.getElementById('telefono')?.value.trim() || '';
  const servicio = document.getElementById('servicio')?.value || '';
  const fecha = document.getElementById('fecha')?.value || '';
  const mensaje = document.getElementById('mensaje')?.value.trim() || '';
  
  if (!nombre || !correo || !mascota) {
    mostrarToast('⚠️ Por favor completa los campos obligatorios (*): Nombre, Correo y Mascota', '#e74c3c');
    return;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(correo)) {
    mostrarToast('⚠️ Ingresa un correo electrónico válido', '#e74c3c');
    return;
  }
  
  mostrarToast('✅ ¡Solicitud enviada! Te contactaremos en menos de 2 horas.', 'var(--verde)');
  
  const inputs = ['nombre', 'correo', 'telefono', 'fecha', 'mensaje'];
  inputs.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  const selects = ['mascota', 'servicio'];
  selects.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.options.length > 0) {
      el.selectedIndex = 0;
    }
  });

  if (document.getElementById('fecha')) {
    document.getElementById('fecha').value = '';
  }
}

// ───────────────────────────────────────────────────────────
// 5. FUNCIÓN PARA MOSTRAR TOAST (notificaciones flotantes)
// ───────────────────────────────────────────────────────────
function mostrarToast(mensaje, color) {
  const toast = document.createElement('div');
  toast.style.cssText = `position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
    background: ${color}; color: #fff; padding: 12px 28px; border-radius: 30px;
    font-family: Nunito; font-weight: 700; z-index: 99999;
    box-shadow: 0 6px 24px rgba(0,0,0,0.2); transition: opacity 0.5s;
    text-align: center; white-space: nowrap;`;

  if (mensaje.length > 40) {
    toast.style.whiteSpace = 'normal';
    toast.style.maxWidth = '90%';
    toast.style.fontSize = '0.9rem';
    toast.style.padding = '12px 20px';
  }
  
  toast.textContent = mensaje;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 600);
  }, 3200);
}

// ───────────────────────────────────────────────────────────
// 6. ANIMACIONES DE ENTRADA CON INTERSECTION OBSERVER
// ───────────────────────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

const elementosAnimados = document.querySelectorAll('.service-card, .plan-card, .vet-card, .testimonial-card');
elementosAnimados.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(25px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// ───────────────────────────────────────────────────────────
// 7. CERRAR ALERTA PROMOCIONAL (manejo adicional)
// ───────────────────────────────────────────────────────────
document.addEventListener('click', (e) => {
  if (e.target.closest('#alertaPromo button')) {
    const alerta = document.getElementById('alertaPromo');
    if (alerta) alerta.style.display = 'none';
  }
});

// ───────────────────────────────────────────────────────────
// 8. CERRAR ALERTA DE BOOTSTRAP MANUALMENTE (compatibilidad)
// ───────────────────────────────────────────────────────────
const closeButtons = document.querySelectorAll('.alert .btn-close');
closeButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const alert = e.target.closest('.alert');
    if (alert) alert.style.display = 'none';
  });
});

// ───────────────────────────────────────────────────────────
// 9. SMOOTH SCROLL PARA LINKS INTERNOS (mejora UX)
// ───────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ───────────────────────────────────────────────────────────
// 10. BOTÓN SCROLL TOP AL HACER CLICK
// ───────────────────────────────────────────────────────────
if (scrollBtn) {
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

console.log('✅ VetCare Plus — JavaScript cargado correctamente');