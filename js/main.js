(function () {
  "use strict";

  var TARGET = new Date("2027-02-25T00:00:00+01:00").getTime();

  function pendingBox(text) {
    var box = document.createElement("div");
    box.className = "ph";
    box.textContent = text;
    return box;
  }

  function frame(src, alt, ratioClass, pendingText, fit) {
    var wrap = document.createElement("div");
    wrap.className = "frame " + ratioClass + (fit === "contain" ? " frame-contain" : fit === "top" ? " frame-top" : "");
    if (!src) {
      wrap.appendChild(pendingBox(pendingText));
      return wrap;
    }
    var img = document.createElement("img");
    img.src = src;
    img.alt = alt || "";
    img.addEventListener("error", function () {
      img.replaceWith(pendingBox(pendingText));
    });
    wrap.appendChild(img);
    return wrap;
  }

  function slug(text, index) {
    var base = String(text || "equipo")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return (base || "equipo") + "-" + String(index + 1);
  }

  function setupNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;

    var label = toggle.querySelector(".sr-only");

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (label) label.textContent = open ? "Cerrar menú" : "Abrir menú";
    }

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });

    var page = document.body.getAttribute("data-page");
    if (!page) return;
    var current = nav.querySelector('[data-nav="' + page + '"]');
    if (current) current.setAttribute("aria-current", "page");
  }

  function setupCountdown() {
    var root = document.getElementById("countdown");
    if (!root) return;
    var days = document.getElementById("cd-days");
    var hours = document.getElementById("cd-hours");
    var minutes = document.getElementById("cd-minutes");
    var seconds = document.getElementById("cd-seconds");
    if (!days || !hours || !minutes || !seconds) return;

    function tick() {
      var diff = TARGET - Date.now();
      if (diff <= 0) {
        window.clearInterval(timer);
        root.replaceChildren();
        var done = document.createElement("p");
        done.className = "countdown-done";
        done.textContent = "Fecha de inicio alcanzada";
        root.appendChild(done);
        return;
      }
      var total = Math.floor(diff / 1000);
      days.textContent = String(Math.floor(total / 86400));
      hours.textContent = String(Math.floor((total % 86400) / 3600));
      minutes.textContent = String(Math.floor((total % 3600) / 60));
      seconds.textContent = String(total % 60);
    }

    var timer = window.setInterval(tick, 1000);
    tick();
  }


  function protectPhoto(el) {
    el.addEventListener("contextmenu", function (event) { event.preventDefault(); });
    el.addEventListener("dragstart", function (event) { event.preventDefault(); });
    el.querySelectorAll("img").forEach(function (img) {
      img.draggable = false;
      img.addEventListener("contextmenu", function (event) { event.preventDefault(); });
    });
  }

  var lightbox = null;
  function openLightbox(src, name) {
    closeLightbox();
    lightbox = document.createElement("div");
    lightbox.className = "photo-lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", name);
    var img = document.createElement("img");
    img.className = "photo-lightbox-img";
    img.src = src;
    img.alt = name;
    img.draggable = false;
    var caption = document.createElement("p");
    caption.className = "photo-lightbox-caption";
    caption.textContent = name;
    var close = document.createElement("button");
    close.type = "button";
    close.className = "photo-lightbox-close";
    close.setAttribute("aria-label", "Cerrar");
    close.title = "Cerrar";
    close.textContent = "\u00d7";
    close.addEventListener("click", closeLightbox);
    lightbox.appendChild(img);
    lightbox.appendChild(caption);
    lightbox.appendChild(close);
    protectPhoto(lightbox);
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
    document.body.appendChild(lightbox);
    document.body.classList.add("lightbox-open");
    close.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.remove();
    lightbox = null;
    document.body.classList.remove("lightbox-open");
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeLightbox();
  });

  function renderEquipos() {
    document.querySelectorAll(".equipos-root").forEach(function (root) {
      renderEquiposEn(root, root.getAttribute("data-categoria") || document.body.getAttribute("data-categoria"));
    });
    var legacy = document.getElementById("equipos-root");
    if (legacy && !legacy.classList.contains("equipos-root")) {
      renderEquiposEn(legacy, document.body.getAttribute("data-categoria"));
    }
  }

  function renderEquiposEn(root, categoria) {
    var equipos = window.TCCB_EQUIPOS && window.TCCB_EQUIPOS[categoria];
    root.replaceChildren();

    if (!equipos || !equipos.length) {
      var empty = document.createElement("p");
      empty.className = "more-teams";
      empty.textContent = "Próximamente más equipos";
      root.appendChild(empty);
      return;
    }

    equipos.forEach(function (team, index) {
      var article = document.createElement("article");
      article.className = "team";
      article.id = slug(team.nombre, index);

      var plate = document.createElement("div");
      plate.className = "team-nameplate";
      var crestWrap = document.createElement("div");
      crestWrap.className = "crest-wrap";
      var crest = frame(team.escudo, "Escudo de " + (team.nombre || "equipo"), "frame-crest", "Escudo pendiente");
      if (team.escudoColor) {
        var crestImg = crest.querySelector("img");
        if (crestImg) crestImg.classList.add("crest-color");
      }
      crestWrap.appendChild(crest);
      plate.appendChild(crestWrap);
      var title = document.createElement("h2");
      title.textContent = team.nombre || "Equipo";
      plate.appendChild(title);
      article.appendChild(plate);

      var photoFrame = frame(team.foto, team.nombre || "Equipo", "frame-team", "Foto pendiente", team.encuadre);
      if (team.foto) {
        var photoBtn = document.createElement("button");
        photoBtn.type = "button";
        photoBtn.className = "team-photo-btn";
        photoBtn.setAttribute("aria-label", "Ampliar foto");
        photoBtn.title = "Ampliar foto";
        photoBtn.appendChild(photoFrame);
        protectPhoto(photoBtn);
        photoBtn.addEventListener("click", function () {
          openLightbox(team.foto, team.nombre || "Equipo");
        });
        article.appendChild(photoBtn);
      } else {
        article.appendChild(photoFrame);
      }

      var players = team.jugadores || [];
      if (players.length) {
        var plantilla = document.createElement("h3");
        plantilla.textContent = "Plantilla";
        article.appendChild(plantilla);
        var list = document.createElement("ul");
        list.className = "roster-plain";
        players.forEach(function (player) {
          var item = document.createElement("li");
          var badge = document.createElement("span");
          badge.className = "dorsal-num";
          badge.textContent = player.dorsal || "—";
          var name = document.createElement("span");
          name.textContent = player.nombre || "";
          item.appendChild(badge);
          item.appendChild(name);
          list.appendChild(item);
        });
        article.appendChild(list);
      }
      root.appendChild(article);
    });

    var more = document.createElement("p");
    more.className = "more-teams";
    more.textContent = "Próximamente más equipos";
    root.appendChild(more);
  }

  var VENUE_ORDER = [
    "Polideportivo Arroyo de la Miel",
    "Polideportivo Ramón Rico",
    "Polideportivo La Mosca",
    "Pabellón JM Martín Urbano (Los Guindos)",
    "CEIP Ramón del Valle Inclán (Málaga)"
  ];
  var TEAM_CRESTS = {
    "Unicaja": "assets/equipos/escudo-unicaja.png",
    "Mataró": "assets/palmares/ue-mataro.png",
    "Fundación Granada": "assets/palmares/fundacion-cb-granada.png",
    "Valencia Basket": "assets/palmares/valencia-basket.png",
    "El Palo": "assets/equipos/org-cb-el-palo.png",
    "Estudiantes": "assets/palmares/estudiantes.png",
    "Joventut": "assets/palmares/joventut.png",
    "IFB Joventut": "assets/equipos/escudo-ifb-joventut.png",
    "Luther King": "assets/equipos/escudo-luther-king.png",
    "Alcobendas": "assets/palmares/cb-alcobendas.png",
    "Sant Feliu": "assets/palmares/santfeliuenc.png",
    "Benalmádena": "assets/equipos/org-cb-benalmadena.png",
    "Real Madrid": "assets/palmares/real-madrid.png",
    "Cordobasket": "assets/equipos/escudo-cordobasket.png",
    "Dos Hermanas": "assets/equipos/escudo-dos-hermanas.png",
    "CB Ciudad de Dos Hermanas": "assets/equipos/escudo-dos-hermanas.png",
    "La Salle": "assets/equipos/escudo-la-salle.png",
    "Vircell": "assets/equipos/escudo-vircell.png",
    "Manzano FCBG": "assets/equipos/escudo-vircell.png",
    "FCBG": "assets/equipos/escudo-vircell.png",
    "Ciudad de Córdoba": "assets/equipos/escudo-ciudad-de-cordoba-masculino.svg",
    "FC Barcelona": "assets/palmares/fc-barcelona.png"
  };
  var TEAM_INITIALS = {
    "CB 7 Palmas": "7P",
    "Puerto Real": "PR",
    "Virgen del Carmen": "VC",
    "Gran Canaria": "GC",
    "Fenerbache": "F",
    "Zalguiris": "Z",
    "EBG": "EBG",
    "Candelaria": "C",
    "Olivar": "O"
  };
  var FASE_LABEL = {
    grupos: "Grupos",
    cruces: "Cruces",
    "clasificación": "Clasificación",
    final: "Final"
  };
  var DIAS = [
    { id: "2027-02-25", label: "Jueves 25" },
    { id: "2027-02-26", label: "Viernes 26" },
    { id: "2027-02-27", label: "Sábado 27" },
    { id: "2027-02-28", label: "Domingo 28" }
  ];

  function categoriaLabel(value) {
    return value === "femenina" ? "Femenina" : "Masculina";
  }

  function hasResult(match) {
    return String(match.resultadoLocal || "").trim() !== "" && String(match.resultadoVisitante || "").trim() !== "";
  }

  function renderCalendario() {
    var root = document.getElementById("calendario-root");
    if (!root) return;
    var matches = window.TCCB_CALENDARIO || [];
    var grupos = window.TCCB_GRUPOS || {};
    var state = { dia: "2027-02-25", categoria: "todos", grupo: "todos" };

    var groupsBoard = document.createElement("section");
    groupsBoard.className = "groups-board";
    groupsBoard.setAttribute("aria-label", "Grupos");
    var groupsTitle = document.createElement("h2");
    groupsTitle.className = "groups-title";
    groupsTitle.textContent = "Grupos";
    groupsBoard.appendChild(groupsTitle);
    var cats = document.createElement("div");
    cats.className = "groups-cats";
    ["femenina", "masculina"].forEach(function (cat) {
      var block = document.createElement("section");
      block.className = "groups-cat " + cat;
      var heading = document.createElement("h3");
      heading.textContent = categoriaLabel(cat);
      block.appendChild(heading);
      var grid = document.createElement("div");
      grid.className = "groups-grid";
      ["A", "B", "C", "D"].forEach(function (grupo) {
        var card = document.createElement("article");
        card.className = "group-card";
        var h = document.createElement("h4");
        h.textContent = "Grupo " + grupo;
        card.appendChild(h);
        var list = document.createElement("ul");
        var teams = (grupos[cat] && grupos[cat][grupo]) || [];
        teams.forEach(function (name) {
          var item = document.createElement("li");
          item.appendChild(teamBadge(name));
          item.appendChild(document.createTextNode(name));
          list.appendChild(item);
        });
        card.appendChild(list);
        grid.appendChild(card);
      });
      block.appendChild(grid);
      cats.appendChild(block);
    });
    groupsBoard.appendChild(cats);

    var controls = document.createElement("div");
    controls.className = "cal-controls";

    var tabs = document.createElement("div");
    tabs.className = "day-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Día");
    DIAS.forEach(function (day) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "day-tab";
      button.setAttribute("role", "tab");
      button.dataset.dia = day.id;
      button.textContent = day.label;
      button.addEventListener("click", function () {
        state.dia = day.id;
        draw();
      });
      tabs.appendChild(button);
    });

    var filters = document.createElement("div");
    filters.className = "cal-filters";

    function selectFilter(label, key, options) {
      var wrap = document.createElement("label");
      wrap.className = "cal-filter";
      var span = document.createElement("span");
      span.textContent = label;
      var select = document.createElement("select");
      options.forEach(function (option) {
        var node = document.createElement("option");
        node.value = option.value;
        node.textContent = option.label;
        select.appendChild(node);
      });
      select.addEventListener("change", function () {
        state[key] = select.value;
        draw();
      });
      wrap.appendChild(span);
      wrap.appendChild(select);
      return wrap;
    }

    filters.appendChild(selectFilter("Categoría", "categoria", [
      { value: "todos", label: "Todos" },
      { value: "masculina", label: "Masculina" },
      { value: "femenina", label: "Femenina" }
    ]));
    filters.appendChild(selectFilter("Grupo", "grupo", [
      { value: "todos", label: "Todos" },
      { value: "A", label: "Grupo A" },
      { value: "B", label: "Grupo B" },
      { value: "C", label: "Grupo C" },
      { value: "D", label: "Grupo D" }
    ]));

    controls.appendChild(tabs);
    controls.appendChild(filters);

    var board = document.createElement("div");
    board.className = "cal-board";
    root.replaceChildren(groupsBoard, controls, board);

    function teamInitials(name) {
      if (TEAM_INITIALS[name]) return TEAM_INITIALS[name];
      var words = String(name || "Equipo").split(/\s+/).filter(function (word) {
        return ["de", "la", "el", "los", "las"].indexOf(word.toLowerCase()) === -1;
      });
      if (words.length === 1) return words[0].charAt(0).toUpperCase();
      return words.slice(0, 2).map(function (word) {
        return word.charAt(0).toUpperCase();
      }).join("");
    }

    function teamBadge(name) {
      var src = TEAM_CRESTS[name];
      if (src) {
        var img = document.createElement("img");
        img.className = "mini-crest crest-color";
        img.src = src;
        img.alt = "";
        img.width = 22;
        img.height = 22;
        img.addEventListener("error", function () {
          img.replaceWith(initialsBadge(name));
        });
        return img;
      }
      return initialsBadge(name);
    }

    function initialsBadge(name) {
      var badge = document.createElement("span");
      badge.className = "initials-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.textContent = teamInitials(name);
      return badge;
    }

    function passes(match) {
      if (state.categoria !== "todos" && match.categoria !== state.categoria) return false;
      if (state.grupo !== "todos" && match.grupo !== state.grupo) return false;
      return true;
    }

    function side(name, result) {
      var node = document.createElement("span");
      node.className = "match-side";
      node.appendChild(teamBadge(name));
      node.appendChild(document.createTextNode(name || "Equipo"));
      if (result !== undefined && result !== null && String(result).trim() !== "") {
        var score = document.createElement("span");
        score.className = "side-score";
        score.textContent = String(result).trim();
        node.appendChild(score);
      }
      return node;
    }


    function pollBlock(match) {
      var idx = matches.indexOf(match);
      var wrap = document.createElement("div");
      wrap.className = "poll";
      var q = document.createElement("p");
      q.className = "poll-q";
      q.textContent = "¿Quién crees que ganará?";
      wrap.appendChild(q);
      var btns = document.createElement("div");
      btns.className = "poll-btns";
      var bar = document.createElement("div");
      bar.className = "poll-bar";
      bar.style.display = "none";
      var fill = document.createElement("i");
      bar.appendChild(fill);
      var pct = document.createElement("div");
      pct.className = "poll-pct";
      pct.style.display = "none";
      var pctA = document.createElement("span");
      var pctB = document.createElement("span");
      pct.appendChild(pctA);
      pct.appendChild(pctB);
      var voted = null;
      try { voted = localStorage.getItem("tccb-poll-" + idx); } catch (e) {}
      var buttons = {};
      function count(key) {
        return fetch("https://abacus.jasoncameron.dev/get/tccb2027-poll/" + key)
          .then(function (r) { return r.ok ? r.json() : { value: 0 }; })
          .then(function (d) { return d.value || 0; })
          .catch(function () { return 0; });
      }
      function show(a, b) {
        var total = a + b;
        var pa = total ? Math.round(a / total * 100) : (voted === "a" ? 100 : 0);
        fill.style.width = pa + "%";
        pctA.textContent = pa + " %";
        pctB.textContent = (100 - pa) + " %";
        bar.style.display = "block";
        pct.style.display = "flex";
      }
      function mark() {
        ["a", "b"].forEach(function (sideKey) {
          buttons[sideKey].disabled = !!voted;
          buttons[sideKey].className = "poll-btn" + (voted === sideKey ? " sel" : "");
        });
      }
      ["a", "b"].forEach(function (sideKey) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "poll-btn";
        btn.textContent = sideKey === "a" ? match.local : match.visitante;
        btn.addEventListener("click", function () {
          if (voted) return;
          voted = sideKey;
          try { localStorage.setItem("tccb-poll-" + idx, sideKey); } catch (e) {}
          mark();
          var other = sideKey === "a" ? "b" : "a";
          Promise.all([
            fetch("https://abacus.jasoncameron.dev/hit/tccb2027-poll/p" + idx + "-" + sideKey)
              .then(function (r) { return r.ok ? r.json() : { value: 1 }; })
              .then(function (d) { return d.value || 1; })
              .catch(function () { return 1; }),
            count("p" + idx + "-" + other)
          ]).then(function (vals) {
            if (sideKey === "a") show(vals[0], vals[1]); else show(vals[1], vals[0]);
          });
        });
        buttons[sideKey] = btn;
        btns.appendChild(btn);
      });
      wrap.appendChild(btns);
      wrap.appendChild(bar);
      wrap.appendChild(pct);
      mark();
      if (voted) {
        Promise.all([count("p" + idx + "-a"), count("p" + idx + "-b")])
          .then(function (vals) { show(vals[0], vals[1]); });
      }
      return wrap;
    }

    function matchCard(match) {
      var card = document.createElement("article");
      var fase = match.fase || "grupos";
      card.className = "match-card fase-" + (fase === "clasificación" ? "clasificacion" : fase) + (hasResult(match) ? " is-final" : "");
      var time = document.createElement("p");
      time.className = "match-time";
      time.textContent = match.hora || "";
      var meta = document.createElement("p");
      meta.className = "match-meta";
      var bits = [categoriaLabel(match.categoria)];
      if (fase === "grupos" && match.grupo) bits.push("Grupo " + match.grupo);
      else if (FASE_LABEL[fase]) bits.push(FASE_LABEL[fase]);
      if (match.pista) bits.push("Pista " + match.pista);
      meta.appendChild(document.createTextNode(bits.join(" · ")));
      var teams = document.createElement("p");
      teams.className = "match-teams";
      if (match.etiqueta) {
        var label = document.createElement("span");
        label.className = "match-label";
        label.textContent = match.etiqueta;
        teams.appendChild(label);
      } else {
        teams.appendChild(side(match.local, hasResult(match) ? match.resultadoLocal : null));
        teams.appendChild(side(match.visitante, hasResult(match) ? match.resultadoVisitante : null));
      }
      card.appendChild(time);
      card.appendChild(meta);
      card.appendChild(teams);
      if (!hasResult(match)) {
        var score = document.createElement("p");
        score.className = "match-score";
        score.textContent = "Pendiente";
        card.appendChild(score);
      }
      if (!match.etiqueta && match.local && match.visitante) {
        card.appendChild(pollBlock(match));
      }
      return card;
    }

    function draw() {
      tabs.querySelectorAll(".day-tab").forEach(function (button) {
        var on = button.dataset.dia === state.dia;
        button.setAttribute("aria-selected", on ? "true" : "false");
      });
      board.replaceChildren();
      var dayMatches = matches.filter(function (match) {
        return match.dia === state.dia && passes(match);
      });
      if (!dayMatches.length) {
        var none = document.createElement("p");
        none.className = "cal-empty";
        none.textContent = "No hay partidos con ese filtro.";
        board.appendChild(none);
        return;
      }
      var venues = VENUE_ORDER.filter(function (sede) {
        return dayMatches.some(function (match) { return match.sede === sede; });
      });
      dayMatches.forEach(function (match) {
        if (venues.indexOf(match.sede) === -1) venues.push(match.sede);
      });
      venues.forEach(function (sede) {
        var section = document.createElement("section");
        section.className = "venue-section";
        var title = document.createElement("h2");
        title.className = "venue-title";
        title.textContent = sede;
        section.appendChild(title);
        var grid = document.createElement("div");
        grid.className = "venue-grid";
        dayMatches.filter(function (match) { return match.sede === sede; })
          .sort(function (a, b) {
            return String(a.hora).localeCompare(String(b.hora), "es") ||
              String(a.pista).localeCompare(String(b.pista), "es");
          })
          .forEach(function (match) { grid.appendChild(matchCard(match)); });
        section.appendChild(grid);
        board.appendChild(section);
      });
    }

    draw();
  }

  function renderClasificaciones() {
    var root = document.getElementById("clasificaciones-root");
    if (!root) return;
    var grupos = window.TCCB_GRUPOS || {};
    var matches = window.TCCB_CALENDARIO || [];
    var state = { categoria: "todos" };

    function initials(name) {
      if (TEAM_INITIALS[name]) return TEAM_INITIALS[name];
      var words = String(name || "Equipo").split(/\s+/).filter(function (w) {
        return ["de", "la", "el", "los", "las"].indexOf(w.toLowerCase()) === -1;
      });
      if (words.length === 1) return words[0].charAt(0).toUpperCase();
      return words.slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join("");
    }
    function badge(name) {
      var src = TEAM_CRESTS[name];
      if (!src) {
        var span = document.createElement("span");
        span.className = "initials-badge";
        span.setAttribute("aria-hidden", "true");
        span.textContent = initials(name);
        return span;
      }
      var img = document.createElement("img");
      img.className = "mini-crest crest-color";
      img.src = src;
      img.alt = "";
      img.width = 22;
      img.height = 22;
      img.addEventListener("error", function () {
        var span = document.createElement("span");
        span.className = "initials-badge";
        span.setAttribute("aria-hidden", "true");
        span.textContent = initials(name);
        img.replaceWith(span);
      });
      return img;
    }

    function computeStandings(cat, grupo) {
      var table = {};
      ((grupos[cat] && grupos[cat][grupo]) || []).forEach(function (name) {
        table[name] = { equipo: name, pj: 0, pg: 0, pp: 0, pf: 0, pc: 0, pts: 0 };
      });
      matches.forEach(function (m) {
        if (m.categoria !== cat || m.grupo !== grupo || m.fase !== "grupos") return;
        var rl = Number(m.resultadoLocal);
        var rv = Number(m.resultadoVisitante);
        if (String(m.resultadoLocal).trim() === "" || String(m.resultadoVisitante).trim() === "" ||
            !isFinite(rl) || !isFinite(rv)) return;
        var local = table[m.local];
        var visitante = table[m.visitante];
        if (!local || !visitante) return;
        local.pj++; visitante.pj++;
        local.pf += rl; local.pc += rv;
        visitante.pf += rv; visitante.pc += rl;
        if (rl > rv) { local.pg++; visitante.pp++; local.pts += 2; visitante.pts += 1; }
        else if (rv > rl) { visitante.pg++; local.pp++; visitante.pts += 2; local.pts += 1; }
      });
      return Object.keys(table).map(function (k) { return table[k]; }).sort(function (a, b) {
        return b.pts - a.pts ||
          (b.pf - b.pc) - (a.pf - a.pc) ||
          b.pf - a.pf ||
          a.equipo.localeCompare(b.equipo, "es");
      });
    }

    var tabs = document.createElement("div");
    tabs.className = "day-tabs standings-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Categoría");
    [["todos", "Todos"], ["masculina", "Masculina"], ["femenina", "Femenina"]].forEach(function (opt) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "day-tab";
      button.setAttribute("role", "tab");
      button.dataset.categoria = opt[0];
      button.textContent = opt[1];
      button.addEventListener("click", function () {
        state.categoria = opt[0];
        draw();
      });
      tabs.appendChild(button);
    });

    var board = document.createElement("div");
    board.className = "standings-board";

    var note = document.createElement("p");
    note.className = "standings-note";
    note.textContent = "Puntos de clasificación: 2 por victoria y 1 por derrota. La clasificación se actualiza una vez los partidos vayan finalizando. En algunos casos puede tardar y se actualizará al final de cada jornada.";

    root.replaceChildren(tabs, board, note);

    function groupTable(cat, grupo) {
      var card = document.createElement("article");
      card.className = "standings-card";
      var h = document.createElement("h3");
      h.textContent = "Grupo " + grupo;
      card.appendChild(h);
      var wrap = document.createElement("div");
      wrap.className = "standings-table-wrap";
      var table = document.createElement("table");
      table.className = "standings-table";
      var thead = document.createElement("thead");
      var headRow = document.createElement("tr");
      ["#", "Equipo", "PJ", "PG", "PP", "PF", "PC", "Dif", "Pts"].forEach(function (label) {
        var th = document.createElement("th");
        th.scope = "col";
        th.textContent = label;
        headRow.appendChild(th);
      });
      thead.appendChild(headRow);
      table.appendChild(thead);
      var tbody = document.createElement("tbody");
      computeStandings(cat, grupo).forEach(function (row, i) {
        var tr = document.createElement("tr");
        var pos = document.createElement("td");
        pos.className = "standings-pos";
        pos.textContent = String(i + 1);
        tr.appendChild(pos);
        var team = document.createElement("td");
        team.className = "standings-team";
        team.appendChild(badge(row.equipo));
        team.appendChild(document.createTextNode(row.equipo));
        tr.appendChild(team);
        [row.pj, row.pg, row.pp, row.pf, row.pc,
         (row.pf - row.pc > 0 ? "+" : "") + (row.pf - row.pc), row.pts].forEach(function (value, j) {
          var td = document.createElement("td");
          if (j === 6) td.className = "standings-pts";
          td.textContent = String(value);
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      wrap.appendChild(table);
      card.appendChild(wrap);
      return card;
    }

    function categorySection(cat, withHeading) {
      var section = document.createElement("section");
      section.className = "standings-cat " + cat;
      if (withHeading) {
        var h = document.createElement("h2");
        h.className = "standings-cat-title";
        h.textContent = categoriaLabel(cat);
        section.appendChild(h);
      }
      var grid = document.createElement("div");
      grid.className = "standings-grid";
      ["A", "B", "C", "D"].forEach(function (grupo) {
        grid.appendChild(groupTable(cat, grupo));
      });
      section.appendChild(grid);
      return section;
    }

    function draw() {
      tabs.querySelectorAll(".day-tab").forEach(function (button) {
        button.setAttribute("aria-selected", button.dataset.categoria === state.categoria ? "true" : "false");
      });
      board.replaceChildren();
      if (state.categoria === "todos") {
        board.appendChild(categorySection("masculina", true));
        board.appendChild(categorySection("femenina", true));
      } else {
        board.appendChild(categorySection(state.categoria, false));
      }
    }

    draw();
  }


  /* Encuestas de portada: mejor afición, campeón masculino y campeona
     femenina. Una caja con tres pestañas; desplegable + Votar y, tras
     votar, top 5 con barras. Votos en Abacus (namespace tccb2027-poll),
     un voto por navegador. Sin peticiones antes de votar. */
  function setupHomePolls() {
    var root = document.getElementById("home-polls");
    var equipos = window.TCCB_EQUIPOS;
    if (!root || !equipos) return;
    var masc = (equipos.masculina || []).map(function (e) { return e.nombre; });
    var fem = (equipos.femenina || []).map(function (e) { return e.nombre; });
    if (!masc.length || !fem.length) return;

    function pollSlug(name) {
      return String(name).toLowerCase().normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 44);
    }
    /* Afición: un club por opción; si tiene equipo en ambas
       categorías se agrupa en una sola, sin sufijo masc./fem. */
    var aficion = [];
    var aficionVistos = {};
    masc.concat(fem).forEach(function (n) {
      var slug = pollSlug(n);
      var label = n;
      /* Manzano FCBG (masc.) y Vircell FCBG (fem.) son el mismo club:
         una sola opción FCBG, conservando la clave de votos existente. */
      if (slug === "manzano-fcbg" || slug === "vircell-fcbg") {
        slug = "vircell-fcbg";
        label = "FCBG";
      }
      if (aficionVistos[slug]) return;
      aficionVistos[slug] = true;
      aficion.push({ label: label, slug: slug });
    });
    var polls = [
      { id: "aficion", tab: "Afición", title: "¿Cuál es la mejor afición del Torneo?", prefix: "home-aficion-", options: aficion },
      { id: "campeon-m", tab: "Campeón masc.", title: "¿Quién será el campeón masculino?", prefix: "home-campeon-m-", options: masc.map(function (n) { return { label: n, slug: pollSlug(n) }; }) },
      { id: "campeon-f", tab: "Campeón fem.", title: "¿Quién será el campeón femenino?", prefix: "home-campeon-f-", options: fem.map(function (n) { return { label: n, slug: pollSlug(n) }; }) }
    ];

    var boxTitle = document.createElement("p");
    boxTitle.className = "home-poll-box-title";
    boxTitle.textContent = "¡Vota a los mejores del TCCB2027!";
    root.appendChild(boxTitle);

    var tabs = document.createElement("div");
    tabs.className = "home-poll-tabs";
    tabs.setAttribute("role", "tablist");
    root.appendChild(tabs);

    polls.forEach(function (poll, pi) {
      var voted = null;
      try { voted = localStorage.getItem("tccb-home-poll-" + poll.id); } catch (e) {}
      /* Votos antiguos de afición con sufijo -masc/-fem: ahora el club va agrupado. */
      if (poll.id === "aficion" && voted) voted = voted.replace(/-(masc|fem)$/, "");
      var loaded = false;

      var tab = document.createElement("button");
      tab.type = "button";
      tab.className = "home-poll-tab" + (pi === 0 ? " sel" : "");
      tab.textContent = poll.tab;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", pi === 0 ? "true" : "false");
      tabs.appendChild(tab);

      var panel = document.createElement("div");
      panel.className = "home-poll-panel";
      if (pi !== 0) panel.hidden = true;
      var title = document.createElement("p");
      title.className = "home-poll-title";
      title.textContent = poll.title;
      panel.appendChild(title);

      var form = document.createElement("div");
      form.className = "home-poll-form";
      var select = document.createElement("select");
      select.setAttribute("aria-label", poll.title);
      var placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "Elige un equipo";
      select.appendChild(placeholder);
      poll.options.forEach(function (opt) {
        var o = document.createElement("option");
        o.value = opt.slug;
        o.textContent = opt.label;
        select.appendChild(o);
      });
      var voteBtn = document.createElement("button");
      voteBtn.type = "button";
      voteBtn.className = "home-poll-vote";
      voteBtn.textContent = "Votar";
      voteBtn.disabled = true;
      select.addEventListener("change", function () { voteBtn.disabled = !select.value; });
      form.appendChild(select);
      form.appendChild(voteBtn);
      panel.appendChild(form);

      var results = document.createElement("div");
      results.className = "home-poll-results";
      results.hidden = true;
      panel.appendChild(results);
      root.appendChild(panel);

      function fetchCount(key) {
        return fetch("https://abacus.jasoncameron.dev/get/tccb2027-poll/" + key)
          .then(function (r) { return r.json(); })
          .then(function (d) { return d && typeof d.value === "number" ? d.value : 0; })
          .catch(function () { return 0; });
      }
      function showResults(counts) {
        var total = counts.reduce(function (a, b) { return a + b; }, 0);
        var rows = poll.options.map(function (opt, i) {
          return { label: opt.label, slug: opt.slug, votes: counts[i], pct: total ? Math.round(counts[i] * 100 / total) : 0 };
        }).sort(function (a, b) { return b.votes - a.votes; });
        var top = rows.slice(0, 5);
        var mine = rows.filter(function (r) { return r.slug === voted; })[0];
        if (mine && top.indexOf(mine) < 0) top.push(mine);
        results.replaceChildren();
        top.forEach(function (r) {
          var row = document.createElement("div");
          row.className = "home-poll-row" + (r.slug === voted ? " sel" : "");
          var name = document.createElement("span");
          name.className = "hp-name";
          name.textContent = r.label + (r.slug === voted ? " ✓" : "");
          var pct = document.createElement("span");
          pct.className = "hp-pct";
          pct.textContent = r.pct + " %";
          var bar = document.createElement("span");
          bar.className = "hp-bar";
          var fill = document.createElement("i");
          fill.style.width = r.pct + "%";
          bar.appendChild(fill);
          row.appendChild(name);
          row.appendChild(pct);
          row.appendChild(bar);
          results.appendChild(row);
        });
        form.hidden = true;
        results.hidden = false;
      }
      function loadResults(overrideSlug, overrideValue) {
        if (loaded && overrideSlug === undefined) return;
        loaded = true;
        Promise.all(poll.options.map(function (opt) {
          if (opt.slug === overrideSlug && typeof overrideValue === "number") return Promise.resolve(overrideValue);
          return fetchCount(poll.prefix + opt.slug);
        })).then(showResults);
      }
      voteBtn.addEventListener("click", function () {
        if (!select.value || voted) return;
        voted = select.value;
        voteBtn.disabled = true;
        select.disabled = true;
        try { localStorage.setItem("tccb-home-poll-" + poll.id, voted); } catch (e) {}
        fetch("https://abacus.jasoncameron.dev/hit/tccb2027-poll/" + poll.prefix + voted)
          .then(function (r) { return r.json(); })
          .then(function (d) { loadResults(voted, d && typeof d.value === "number" ? d.value : undefined); })
          .catch(function () { loadResults(); });
      });
      tab.addEventListener("click", function () {
        tabs.querySelectorAll(".home-poll-tab").forEach(function (t) {
          t.classList.toggle("sel", t === tab);
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        root.querySelectorAll(".home-poll-panel").forEach(function (pn) { pn.hidden = pn !== panel; });
        if (voted) loadResults();
      });
      poll._panel = panel;
      if (pi === 0 && voted) loadResults();
    });
  }

  setupNav();
  setupCountdown();
  setupHomePolls();
  renderEquipos();
  renderCalendario();
  renderClasificaciones();
})();
