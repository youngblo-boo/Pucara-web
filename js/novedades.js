// Instituto Pucará — carga y muestra de Novedades
// Fuente de datos: Google Sheet publicada como CSV (ver README.md) o, si no
// está configurada, data/novedades-ejemplo.json como demostración.
(function () {
  "use strict";

  var CATS = {
    evento: { label: "Evento", cls: "tag-evento" },
    aviso: { label: "Aviso", cls: "tag-aviso" },
    institucional: { label: "Institucional", cls: "tag-institucional" },
    logro: { label: "Logro", cls: "tag-institucional" }
  };

  function slug(s) {
    return (s || "")
      .toString()
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  // Parser de CSV liviano (soporta comillas, comas y saltos de línea dentro de campos)
  function parseCSV(text) {
    var rows = [];
    var row = [];
    var field = "";
    var inQuotes = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (inQuotes) {
        if (c === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; }
          else { inQuotes = false; }
        } else {
          field += c;
        }
      } else {
        if (c === '"') inQuotes = true;
        else if (c === ",") { row.push(field); field = ""; }
        else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
        else if (c === "\r") { /* ignorar */ }
        else field += c;
      }
    }
    if (field.length || row.length) { row.push(field); rows.push(row); }
    if (!rows.length) return [];
    var headers = rows[0].map(function (h) { return slug(h); });
    return rows.slice(1)
      .filter(function (r) { return r.some(function (v) { return v && v.trim(); }); })
      .map(function (r) {
        var obj = {};
        headers.forEach(function (h, idx) { obj[h] = (r[idx] || "").trim(); });
        return obj;
      });
  }

  function normalize(items) {
    return items
      .map(function (it) {
        return {
          fecha: it.fecha || "",
          titulo: it.titulo || "Sin título",
          categoria: slug(it.categoria) || "institucional",
          texto: it.texto || it.descripcion || "",
          imagen: it.imagen || it.foto || "",
          destacado: slug(it.destacado) === "si" || slug(it.destacado) === "sí"
        };
      })
      .filter(function (it) { return it.titulo && it.titulo !== "Sin título" || it.texto; })
      .sort(function (a, b) { return (b.fecha || "").localeCompare(a.fecha || ""); });
  }

  function fetchSheet(url) {
    return fetch(url, { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("No se pudo leer la planilla (" + r.status + ")");
        return r.text();
      })
      .then(parseCSV);
  }

  function fetchFallback() {
    return fetch("data/novedades-ejemplo.json", { cache: "no-store" })
      .then(function (r) { return r.json(); });
  }

  function load() {
    var url = (window.SITE_CONFIG || {}).NOVEDADES_SHEET_CSV_URL;
    var promise = url ? fetchSheet(url).catch(function (err) {
      console.warn("Novedades: no se pudo leer la Google Sheet, se muestran datos de ejemplo.", err);
      return fetchFallback();
    }) : fetchFallback();
    return promise.then(normalize);
  }

  function fmtDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + (iso.length <= 10 ? "T00:00:00" : ""));
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("es-AR", { day: "2-digit", month: "long", year: "numeric" });
  }

  function cardHTML(item, opts) {
    opts = opts || {};
    var cat = CATS[item.categoria] || { label: item.categoria || "Novedad", cls: "" };
    var img = item.imagen
      ? '<img src="' + item.imagen + '" alt="" loading="lazy">'
      : "";
    return (
      '<article class="news-card' + (opts.featured ? " featured" : "") + '">' +
      img +
      '<div class="news-body">' +
      '<span class="news-tag ' + cat.cls + '">' + cat.label + "</span>" +
      '<span class="news-date">' + fmtDate(item.fecha) + "</span>" +
      "<h3>" + item.titulo + "</h3>" +
      "<p>" + item.texto + "</p>" +
      "</div></article>"
    );
  }

  function renderGrid(target, items) {
    var grid = document.querySelector(target);
    if (!grid) return;
    if (!items.length) {
      grid.innerHTML = '<p class="news-empty">Todavía no hay novedades cargadas. Volvé a pasar pronto.</p>';
      return;
    }
    grid.innerHTML = items
      .map(function (item, i) { return cardHTML(item, { featured: i === 0 }); })
      .join("");
  }

  function renderPreview(target, items, limit) {
    var grid = document.querySelector(target);
    if (!grid) return;
    var subset = items.slice(0, limit || 3);
    if (!subset.length) {
      grid.innerHTML = '<p class="news-empty">Todavía no hay novedades cargadas.</p>';
      return;
    }
    grid.innerHTML = subset.map(function (item) { return cardHTML(item); }).join("");
  }

  function initGridPage() {
    var grid = document.querySelector("#newsGrid");
    if (!grid) return;
    grid.innerHTML = '<div class="news-skeleton"></div><div class="news-skeleton"></div><div class="news-skeleton"></div>';

    load().then(function (items) {
      window.__novedades = items; // para el filtro
      renderGrid("#newsGrid", items);
      wireFilters(items);
    }).catch(function (err) {
      console.error(err);
      grid.innerHTML = '<p class="news-error">No se pudieron cargar las novedades en este momento.</p>';
    });
  }

  function wireFilters(items) {
    var buttons = document.querySelectorAll(".filter-btn");
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        var cat = btn.getAttribute("data-filter");
        var filtered = cat === "todas" ? items : items.filter(function (it) { return it.categoria === cat; });
        renderGrid("#newsGrid", filtered);
      });
    });
  }

  function initPreviewSection() {
    var grid = document.querySelector("#newsPreview");
    if (!grid) return;
    load().then(function (items) {
      renderPreview("#newsPreview", items, 3);
    }).catch(function (err) {
      console.error(err);
      grid.innerHTML = '<p class="news-error">No se pudieron cargar las novedades en este momento.</p>';
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initGridPage();
    initPreviewSection();
  });
})();
