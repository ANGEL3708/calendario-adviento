(function () {
  var C = window.CONFIG, D = window.DIAS, E = window.ESPECIALES || {};
  var desfase = C.fechaPrueba ? new Date(C.fechaPrueba).getTime() - Date.now() : 0;
  var ahora = function () { return new Date(Date.now() + desfase); };
  var apertura = function (d) { return new Date(C.anio, C.mes - 1, d, 0, 0, 0); };
  var LLAVE = "adviento-vistos-" + C.anio;
  var NDIAS = new Date(C.anio, C.mes, 0).getDate();
  var COMUNES = ["❄️", "⭐", "🎄", "🎁", "🔔", "🧦", "🍬", "🦌"];
  var VELAS = '<svg viewBox="0 0 60 44" aria-hidden="true">' +
    '<g class="v"><rect x="8" y="18" width="9" height="24" rx="2"/><path class="llama" d="M12.5 4c4 5 3 9 0 12-3-3-4-7 0-12z"/></g>' +
    '<g class="v"><rect x="25" y="12" width="10" height="30" rx="2"/><path class="llama l2" d="M30 -2c4.500 6 3.500 10 0 13.500-3.500-3.500-4.500-7.500 0-13.500z"/></g>' +
    '<g class="v"><rect x="43" y="22" width="9" height="20" rx="2"/><path class="llama l3" d="M47.500 8c4 5 3 9 0 12-3-3-4-7 0-12z"/></g></svg>';

  function leerVistos() { try { return JSON.parse(localStorage.getItem(LLAVE)) || {}; } catch (e) { return {}; } }
  function guardarVisto(d) { try { var v = leerVistos(); v[d] = 1; localStorage.setItem(LLAVE, JSON.stringify(v)); } catch (e) {} }

  var $ = function (id) { return document.getElementById(id); };
  var grid = $("grid"), modal = $("modal"), cont = $("contenido"), reloj = null;

  $("titulo").textContent = C.titulo;
  $("subtitulo").textContent = C.subtitulo;
  document.title = C.titulo;

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt) e.textContent = txt;
    return e;
  }

  ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].forEach(function (n) { grid.appendChild(el("div", "sem", n)); });
  for (var i = 0; i < new Date(C.anio, C.mes - 1, 1).getDay(); i++) grid.appendChild(el("div", "vacio"));

  var botones = [];
  for (var d = 1; d <= NDIAS; d++) {
    (function (d) {
      var esp = E[d], tipo = esp ? esp.tipo : "comun";
      var b = el("button", "dia t-" + tipo);
      b.dataset.base = "dia t-" + tipo;
      b.appendChild(el("span", "num", String(d)));
      var ad = el("span", "adorno");
      if (tipo === "velas" && !esp.adorno) ad.innerHTML = VELAS; else ad.textContent = (esp && esp.adorno) || COMUNES[d % COMUNES.length];
      b.appendChild(ad);
      if (esp && esp.etiqueta) b.appendChild(el("span", "etq", esp.etiqueta));
      b.addEventListener("click", function () { abrirDia(d); });
      grid.appendChild(b);
      botones[d] = b;
    })(d);
  }

  function refrescar() {
    var vistos = leerVistos();
    for (var d = 1; d <= NDIAS; d++) {
      var libre = ahora() >= apertura(d);
      botones[d].className = botones[d].dataset.base + " " + (libre ? (vistos[d] ? "visto" : "libre") : "bloqueado");
      botones[d].setAttribute("aria-label", "Día " + d + (libre ? "" : ", bloqueado"));
    }
  }

  function mostrar() { modal.hidden = false; document.body.style.overflow = "hidden"; }
  function cerrar() {
    modal.hidden = true; cont.textContent = ""; document.body.style.overflow = "";
    if (reloj) { clearInterval(reloj); reloj = null; }
    refrescar();
  }

  function abrirDia(d) {
    cont.textContent = "";
    if (reloj) { clearInterval(reloj); reloj = null; }
    if (ahora() >= apertura(d)) { pantallaAbrir(d); } else { pantallaCuenta(d); }
    mostrar();
  }

  function pantallaAbrir(d) {
    cont.appendChild(el("p", "grande", String(d)));
    cont.appendChild(el("p", "texto", "Tu regalo de hoy está listo"));
    var b = el("button", "accion", "Abrir");
    b.addEventListener("click", function () { guardarVisto(d); pantallaRegalo(d); });
    cont.appendChild(b);
  }

  function contenidoDe(x, d, dest) {
    if (x.imagen) { var i = el("img"); i.src = x.imagen; i.alt = x.titulo || ("Día " + d); dest.appendChild(i); }
    if (x.video) { var v = el("video"); v.src = x.video; v.controls = true; v.setAttribute("playsinline", ""); dest.appendChild(v); }
    if (x.youtube) {
      var f = el("iframe"); f.src = "https://www.youtube.com/embed/" + encodeURIComponent(x.youtube);
      f.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture"; f.allowFullscreen = true; dest.appendChild(f);
    }
    if (x.audio) { var a = el("audio"); a.src = x.audio; a.controls = true; dest.appendChild(a); }
    if (x.mensaje) dest.appendChild(el("p", "mensaje", x.mensaje));
    if (x.formulario) formularioDe(x.formulario, d, dest);
  }

  function formularioDe(f, d, dest) {
    var clave = "adviento-borrador-" + C.anio + "-" + d + "-" + f.id;
    var ta = el("textarea", "caja-texto"); ta.rows = 6; ta.placeholder = f.placeholder || "Escribe aquí...";
    try { ta.value = localStorage.getItem(clave) || ""; } catch (e) {}
    ta.addEventListener("input", function () { try { localStorage.setItem(clave, ta.value); } catch (e) {} });
    var btn = el("button", "accion", f.boton || "Enviar"), est = el("p", "estado");
    btn.addEventListener("click", function () {
      var txt = ta.value.trim();
      if (!txt) { est.textContent = "Escribe algo primero."; return; }
      if (!C.web3formsKey) { est.textContent = "Falta configurar la clave en contenido.js"; return; }
      btn.disabled = true; est.textContent = "Enviando...";
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: C.web3formsKey,
          subject: f.asunto || ("Calendario de Adviento - día " + d),
          from_name: "Calendario de Adviento",
          message: txt
        })
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j.success) throw new Error("fallo");
        est.textContent = "Enviado. Gracias 💌"; ta.disabled = true;
        try { localStorage.removeItem(clave); } catch (e) {}
      }).catch(function () { btn.disabled = false; est.textContent = "No se pudo enviar. Intenta de nuevo."; });
    });
    dest.appendChild(ta); dest.appendChild(btn); dest.appendChild(est);
  }

  function pantallaRegalo(d) {
    var x = D[d] || {};
    cont.textContent = "";
    if (x.titulo) cont.appendChild(el("h2", "", x.titulo));
    if (x.pestanas && x.pestanas.length) {
      var barra = el("div", "pestanas"), cuerpo = el("div", "cuerpo"), tabs = [];
      x.pestanas.forEach(function (p, i) {
        var t = el("button", "pestana", p.nombre || ("Parte " + (i + 1)));
        t.addEventListener("click", function () {
          tabs.forEach(function (o) { o.classList.remove("activa"); });
          t.classList.add("activa"); cuerpo.textContent = ""; contenidoDe(p, d, cuerpo);
        });
        tabs.push(t); barra.appendChild(t);
      });
      cont.appendChild(barra); cont.appendChild(cuerpo); tabs[0].click();
    } else { contenidoDe(x, d, cont); }
  }

  function pantallaCuenta(d) {
    cont.appendChild(el("p", "texto", "Este regalo se abre en"));
    var t = el("p", "cuenta"); cont.appendChild(t);
    cont.appendChild(el("p", "texto chico", "Día " + d + " de " + (C.mes === 12 ? "diciembre" : "este mes")));
    function tick() {
      var ms = apertura(d) - ahora();
      if (ms <= 0) { clearInterval(reloj); reloj = null; cont.textContent = ""; pantallaAbrir(d); refrescar(); return; }
      var s = Math.floor(ms / 1000), dd = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600),
          mm = Math.floor(s % 3600 / 60), ss = s % 60, p = function (n) { return (n < 10 ? "0" : "") + n; };
      t.textContent = (dd > 0 ? dd + (dd === 1 ? " día " : " días ") : "") + p(hh) + ":" + p(mm) + ":" + p(ss);
    }
    tick(); reloj = setInterval(tick, 1000);
  }

  $("cerrar").addEventListener("click", cerrar);
  modal.addEventListener("click", function (e) { if (e.target === modal) cerrar(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) cerrar(); });

  refrescar();
  setInterval(function () { if (modal.hidden) refrescar(); }, 30000);
})();
