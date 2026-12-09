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
    wrap.className = "frame " + ratioClass + (fit === "contain" ? " frame-contain" : "");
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

  function renderEquipos() {
    var root = document.getElementById("equipos-root");
    if (!root) return;
    var categoria = document.body.getAttribute("data-categoria");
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

      article.appendChild(frame(team.foto, team.nombre || "Equipo", "frame-team", "Foto pendiente", team.encuadre));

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
  var CREST_COLOR = {
    "Joventut": "assets/palmares/joventut.png",
    "Fundación Granada": "assets/palmares/fundacion-cb-granada.png"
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
          var crest = teamCrest(name);
          if (crest) item.appendChild(crest);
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

    function teamCrest(name) {
      var src = CREST_COLOR[name];
      if (!src) return null;
      var img = document.createElement("img");
      img.className = "mini-crest crest-color";
      img.src = src;
      img.alt = "";
      img.width = 18;
      img.height = 18;
      return img;
    }

    function passes(match) {
      if (state.categoria !== "todos" && match.categoria !== state.categoria) return false;
      if (state.grupo !== "todos" && match.grupo !== state.grupo) return false;
      return true;
    }

    function side(name) {
      var node = document.createElement("span");
      node.className = "match-side";
      var crest = teamCrest(name);
      if (crest) node.appendChild(crest);
      node.appendChild(document.createTextNode(name || "Equipo"));
      return node;
    }

    function matchCard(match) {
      var card = document.createElement("article");
      var fase = match.fase || "grupos";
      card.className = "match-card fase-" + (fase === "clasificación" ? "clasificacion" : fase) + (hasResult(match) ? " is-final" : "");
      var meta = document.createElement("p");
      meta.className = "match-meta";
      var sede = document.createElement("span");
      sede.className = "sede-name";
      sede.textContent = match.sede + " · ";
      meta.appendChild(sede);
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
        teams.appendChild(side(match.local));
        teams.appendChild(side(match.visitante));
      }
      var score = document.createElement("p");
      score.className = "match-score";
      if (hasResult(match)) {
        score.textContent = String(match.resultadoLocal).trim() + " – " + String(match.resultadoVisitante).trim();
      } else {
        score.textContent = "Pendiente";
      }
      card.appendChild(meta);
      card.appendChild(teams);
      card.appendChild(score);
      return card;
    }

    function draw() {
      tabs.querySelectorAll(".day-tab").forEach(function (button) {
        var on = button.dataset.dia === state.dia;
        button.setAttribute("aria-selected", on ? "true" : "false");
      });
      board.replaceChildren();
      var dayMatches = matches.filter(function (match) { return match.dia === state.dia; });
      var venues = VENUE_ORDER.filter(function (sede) {
        return dayMatches.some(function (match) { return match.sede === sede; });
      });
      board.style.setProperty("--cal-venues", String(venues.length || 1));
      var hours = [];
      dayMatches.forEach(function (match) {
        if (hours.indexOf(match.hora) === -1) hours.push(match.hora);
      });
      hours.sort();
      if (!hours.length) {
        var empty = document.createElement("p");
        empty.textContent = "Texto pendiente";
        board.appendChild(empty);
        return;
      }

      var head = document.createElement("div");
      head.className = "venue-head";
      var clock = document.createElement("div");
      clock.textContent = "Hora";
      head.appendChild(clock);
      venues.forEach(function (sede) {
        var cell = document.createElement("div");
        cell.textContent = sede;
        head.appendChild(cell);
      });
      board.appendChild(head);

      var shown = 0;
      hours.forEach(function (hora) {
        var rowMatches = dayMatches.filter(function (match) { return match.hora === hora; });
        var visible = rowMatches.filter(passes);
        if (!visible.length) return;
        shown += 1;
        var row = document.createElement("section");
        row.className = "time-block";
        var time = document.createElement("h2");
        time.className = "slot-time";
        time.textContent = hora;
        row.appendChild(time);
        venues.forEach(function (sede) {
          var slot = document.createElement("div");
          slot.className = "venue-slot";
          var found = rowMatches.filter(function (item) {
            return item.sede === sede && passes(item);
          }).sort(function (a, b) {
            return String(a.pista).localeCompare(String(b.pista), "es");
          });
          if (found.length) {
            found.forEach(function (match) { slot.appendChild(matchCard(match)); });
          } else {
            var blank = document.createElement("div");
            blank.className = "match-empty";
            blank.setAttribute("aria-hidden", "true");
            slot.appendChild(blank);
          }
          row.appendChild(slot);
        });
        board.appendChild(row);
      });
      if (!shown) {
        head.remove();
        var none = document.createElement("p");
        none.textContent = "No hay partidos con ese filtro.";
        board.appendChild(none);
      }
    }

    draw();
  }

  setupNav();
  setupCountdown();
  renderEquipos();
  renderCalendario();
})();
