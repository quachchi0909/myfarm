/**
 * MY FARM - Ứng dụng WebApp Tương tác Giống cây, IoT, Camera & Trợ lý AI
 */
(function () {
  const DATA = window.MYFARM_DATA;
  const SVG = window.MyFarmSVG;
  const STORAGE_KEY = "myfarm_state_v1";

  let autoSimTimer = null;
  let wateringPlotId = null;
  let previewStageKey = null; // Xem trước giai đoạn trong Inspector
  let inspectorViewMode = "game"; // 'game' | 'camera'
  let catalogCategory = "all";
  let catalogSearch = "";
  let selectedCatalogCropId = DATA.crops[0].id;

  function createDefaultState() {
    return {
      gardenName: "Khu Vườn Nhà Hope",
      ownerName: "Gia đình Minh Anh",
      packageId: "standard",
      day: 18,
      selectedPlotId: "A1",
      envTemp: 27.4,
      envAirHumidity: 68,
      plots: [
        {
          id: "A1",
          qrCode: "QR-MF2026-A1",
          cropId: "cai-ngot",
          ageDays: 28,
          moisture: 72,
          nutrient: 88,
          health: 97,
          bioShield: true
        },
        {
          id: "A2",
          qrCode: "QR-MF2026-A2",
          cropId: "ca-chua-bi-nova",
          ageDays: 34,
          moisture: 64,
          nutrient: 82,
          health: 95,
          bioShield: true
        },
        {
          id: "A3",
          qrCode: "QR-MF2026-A3",
          cropId: "xa-lach-thuy-tinh",
          ageDays: 12,
          moisture: 56,
          nutrient: 78,
          health: 92,
          bioShield: true
        },
        {
          id: "A4",
          qrCode: "QR-MF2026-A4",
          cropId: null,
          ageDays: 0,
          moisture: 65,
          nutrient: 80,
          health: 100,
          bioShield: true
        }
      ],
      logs: [
        { time: "Ngày 18 • 06:30", text: "Cảm biến IoT kích hoạt tưới nhỏ giọt Ô A1 & A2 (tiết kiệm 46% nước)." },
        { time: "Ngày 17 • 16:45", text: "Nông dân chú Ba cập nhật: Ô A1 Cải ngọt chuẩn bị thu hoạch đợt đầu." },
        { time: "Ngày 15 • 08:15", text: "Bón phân trùn quế hữu cơ định kỳ cho Ô A2 (Cà chua bi Nova)." },
        { time: "Ngày 06 • 07:00", text: "Gieo giống Xà lách Thủy tinh vào Ô A3, bật phun sương làm mát." }
      ],
      harvestBasket: [
        {
          id: "HV-001",
          cropName: "Rau Muống Hạt Xanh",
          plotId: "A1",
          weightKg: 3.2,
          qr: "QR-MF-88241",
          dateText: "Ngày 14",
          status: "Đã giao tận nhà (Định danh QR)"
        }
      ],
      communityListings: [
        {
          id: "EX-101",
          owner: "Chị Lan (Lô B08 - Thủ Đức)",
          cropName: "Dưa Leo Baby Nhật",
          weightKg: 1.5,
          want: "Đổi lấy Cải ngọt hoặc Xà lách",
          claimed: false
        },
        {
          id: "EX-102",
          owner: "Anh Khoa (Lô C12 - Làng ĐH)",
          cropName: "Húng Quế & Hành Lá",
          weightKg: 0.8,
          want: "Tặng miễn phí cho chủ vườn lân cận",
          claimed: false
        }
      ],
      chatHistory: [
        {
          role: "bot",
          text:
            "Xin chào chủ vườn! Tôi là AI Agent của MY FARM.\n" +
            "Hiện tại Ô A1 (Cải ngọt hữu cơ) đã sẵn sàng thu hoạch, còn Ô A3 (Xà lách Thủy tinh) đang ở ngày 12 với độ ẩm 56% hơi thấp. Bạn có muốn tôi kiểm tra chi tiết hoặc gợi ý thực đơn từ rau trong vườn không?"
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.plots)) return createDefaultState();
      return parsed;
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getCrop(cropId) {
    return DATA.crops.find((c) => c.id === cropId) || null;
  }

  function getPackage(pkgId) {
    return DATA.packages.find((p) => p.id === pkgId) || DATA.packages[1];
  }

  function getSelectedPlot() {
    return state.plots.find((p) => p.id === state.selectedPlotId) || state.plots[0];
  }

  function getCurrentStage(crop, ageDays) {
    if (!crop) return null;
    for (let i = crop.stages.length - 1; i >= 0; i--) {
      if (ageDays >= crop.stages[i].dayStart) return crop.stages[i];
    }
    return crop.stages[0];
  }

  function getStageIndex(crop, stageKey) {
    if (!crop) return 0;
    const idx = crop.stages.findIndex((s) => s.stageKey === stageKey);
    return idx >= 0 ? idx : 0;
  }

  function getPackageYieldScale() {
    if (state.packageId === "basic") return 0.85;
    if (state.packageId === "premier") return 1.25;
    return 1.0;
  }

  function addLog(text) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    state.logs.unshift({
      time: `Ngày ${state.day} • ${hh}:${mm}`,
      text
    });
    if (state.logs.length > 24) state.logs.pop();
  }

  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3200);
  }

  function getProgressPct(crop, ageDays) {
    if (!crop) return 0;
    return Math.min(100, Math.round((ageDays / crop.cycleDays) * 100));
  }

  function estimateHeightCm(crop, ageDays) {
    if (!crop) return 0;
    const t = Math.min(1, ageDays / crop.cycleDays);
    // Đường cong sinh trưởng dạng Sigmoid/Logistic mềm
    const s = 1 / (1 + Math.exp(-8 * (t - 0.45)));
    const s0 = 1 / (1 + Math.exp(-8 * (0 - 0.45)));
    const s1 = 1 / (1 + Math.exp(-8 * (1 - 0.45)));
    const norm = Math.max(0, (s - s0) / (s1 - s0));
    return Math.round(crop.maxHeightCm * norm * 10) / 10;
  }

  function renderQRPatternSVG(seedText) {
    let cells = "";
    let hash = 0;
    for (let i = 0; i < seedText.length; i++) {
      hash = (hash * 31 + seedText.charCodeAt(i)) >>> 0;
    }
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const isFinder =
          (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
        const bit = ((hash >> ((r * 9 + c) % 28)) ^ (r * 3 + c)) & 1;
        if (isFinder || bit) {
          cells += `<rect x="${4 + c * 9}" y="${4 + r * 9}" width="7.5" height="7.5" rx="1" fill="#0f172a"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 90 90" width="94" height="94" aria-label="Mã QR Truy xuất">${cells}</svg>`;
  }

  function buildGrowthCurveSVG(crop, ageDays) {
    const W = 420;
    const H = 115;
    const padL = 28;
    const padR = 14;
    const padT = 14;
    const padB = 22;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const points = [];
    const steps = 24;
    for (let i = 0; i <= steps; i++) {
      const d = (crop.cycleDays * i) / steps;
      const h = estimateHeightCm(crop, d);
      const x = padL + (i / steps) * plotW;
      const y = padT + plotH - (h / crop.maxHeightCm) * plotH;
      points.push([x, y]);
    }
    const linePath = points
      .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
      .join(" ");
    const areaPath = `${linePath} L ${(padL + plotW).toFixed(1)} ${padT + plotH} L ${padL} ${padT + plotH} Z`;

    const curRatio = Math.min(1, ageDays / crop.cycleDays);
    const curX = padL + curRatio * plotW;
    const curH = estimateHeightCm(crop, ageDays);
    const curY = padT + plotH - (curH / crop.maxHeightCm) * plotH;

    return `
      <svg viewBox="0 0 ${W} ${H}" width="100%" height="115" role="img" aria-label="Biểu đồ sinh trưởng">
        <defs>
          <linearGradient id="growthAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${crop.color}" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="${crop.color}" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW}" y2="${padT + plotH}" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#cbd5e1" stroke-width="1"/>
        <path d="${areaPath}" fill="url(#growthAreaGrad)"/>
        <path d="${linePath}" fill="none" stroke="${crop.accentColor}" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="${curX.toFixed(1)}" y1="${padT}" x2="${curX.toFixed(1)}" y2="${padT + plotH}" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="3 3"/>
        <circle cx="${curX.toFixed(1)}" cy="${curY.toFixed(1)}" r="5" fill="#0284c7" stroke="#fff" stroke-width="2"/>
        <text x="${padL}" y="${H - 5}" font-size="10" fill="#64748b">Ngày 0</text>
        <text x="${padL + plotW / 2 - 18}" y="${H - 5}" font-size="10" fill="#64748b">Ngày ${Math.round(crop.cycleDays / 2)}</text>
        <text x="${padL + plotW - 38}" y="${H - 5}" font-size="10" fill="#64748b">Ngày ${crop.cycleDays}</text>
        <text x="2" y="${padT + 8}" font-size="9" fill="#64748b">${crop.maxHeightCm}cm</text>
      </svg>
    `;
  }

  /* ======================== RENDERERS ======================== */
  function renderTopHeader() {
    const totalKg = state.harvestBasket.reduce((acc, item) => acc + item.weightKg, 0);
    document.getElementById("totalHarvestedBadge").textContent = `${totalKg.toFixed(1)} kg`;

    const pkg = getPackage(state.packageId);
    document.getElementById("activePackageBadge").textContent = `${pkg.name.split(" (")[0]} (${pkg.area})`;
    document.getElementById("packageQuickSelect").value = state.packageId;
    document.getElementById("gardenNameHeading").textContent = state.gardenName;
    document.getElementById("simDayCounter").textContent = `Ngày ${state.day}`;
    document.getElementById("envTempVal").textContent = `${state.envTemp.toFixed(1)}°C`;
    document.getElementById("envAirVal").textContent = `${Math.round(state.envAirHumidity)}%`;

    const waterSaves = state.plots
      .map((p) => getCrop(p.cropId)?.waterSavingsPct)
      .filter(Boolean);
    const avgSave = waterSaves.length
      ? Math.round(waterSaves.reduce((a, b) => a + b, 0) / waterSaves.length)
      : 45;
    document.getElementById("envWaterSaveVal").textContent = `${avgSave}%`;
  }

  function renderPlotsGrid() {
    const grid = document.getElementById("plotsGrid");
    const scale = getPackageYieldScale();

    grid.innerHTML = state.plots
      .map((plot) => {
        const crop = getCrop(plot.cropId);
        const stage = crop ? getCurrentStage(crop, plot.ageDays) : null;
        const pct = crop ? getProgressPct(crop, plot.ageDays) : 0;
        const isReady = Boolean(crop && plot.ageDays >= crop.cycleDays - 2);
        const isSelected = plot.id === state.selectedPlotId;
        const moistureColor =
          plot.moisture < 50 ? "fill-red" : plot.moisture < 62 ? "fill-amber" : "fill-blue";

        return `
          <div class="plot-card ${isSelected ? "selected" : ""} ${isReady ? "is-ready" : ""}" data-plot-id="${plot.id}">
            <div class="plot-card-top">
              <span class="plot-id-badge">Ô ${plot.id}</span>
              ${
                crop
                  ? `<span class="badge ${isReady ? "badge-amber" : "badge-green"}">${
                      isReady ? "✨ Thu hoạch ngay" : stage.name
                    }</span>`
                  : `<span class="badge badge-outline">Đất trống</span>`
              }
            </div>

            <div class="plot-svg-stage">
              ${SVG.renderPlant(crop, stage ? stage.stageKey : null, plot.moisture, {
                watering: wateringPlotId === plot.id
              })}
            </div>

            <div class="plot-info-title">
              <span>${crop ? crop.name : "Chưa gieo giống"}</span>
              <small class="muted-text">${crop ? `${(crop.yieldPerPlotKg * scale).toFixed(1)} kg` : "Nhấp để gieo"}</small>
            </div>

            <div class="plot-meta-row">
              <span>${crop ? `Ngày ${plot.ageDays}/${crop.cycleDays}` : "Sẵn sàng gieo hạt"}</span>
              <span>${crop ? `${pct}% phát triển` : "Đất đã ủ hữu cơ"}</span>
            </div>

            <div class="mini-bars">
              <div class="mini-bar-item">
                <span>Độ ẩm đất <strong>${Math.round(plot.moisture)}%</strong></span>
                <div class="progress-track">
                  <div class="progress-fill ${moistureColor}" style="width:${Math.min(100, plot.moisture)}%"></div>
                </div>
              </div>
              <div class="mini-bar-item">
                <span>Dinh dưỡng <strong>${Math.round(plot.nutrient)}%</strong></span>
                <div class="progress-track">
                  <div class="progress-fill fill-green" style="width:${Math.min(100, plot.nutrient)}%"></div>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    grid.querySelectorAll(".plot-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedPlotId = card.dataset.plotId;
        previewStageKey = null;
        saveState();
        renderAllGarden();
      });
    });

    renderActionDock();
  }

  function renderActionDock() {
    const plot = getSelectedPlot();
    const crop = getCrop(plot.cropId);
    const isReady = Boolean(crop && plot.ageDays >= crop.cycleDays - 2);

    document.getElementById("dockSelectedTitle").textContent = crop
      ? `Ô ${plot.id} • ${crop.name} (Ngày ${plot.ageDays}/${crop.cycleDays})`
      : `Ô ${plot.id} • Ô đất trống`;

    document.getElementById("btnWaterPlot").disabled = !crop;
    document.getElementById("btnFertilizePlot").disabled = !crop;
    document.getElementById("btnBioProtect").disabled = !crop;
    document.getElementById("btnHarvestPlot").disabled = !isReady;
  }

  function renderDigitalLog() {
    const container = document.getElementById("digitalLogList");
    container.innerHTML = state.logs
      .map(
        (item) => `
        <div class="log-item">
          <span>${item.text}</span>
          <span class="log-time">${item.time}</span>
        </div>
      `
      )
      .join("");
  }

  function renderInspector() {
    const panel = document.getElementById("inspectorPanel");
    const plot = getSelectedPlot();
    const crop = getCrop(plot.cropId);

    if (!crop) {
      panel.innerHTML = `
        <div class="inspector-top">
          <div>
            <span class="badge badge-outline">Ô ${plot.id} • ${plot.qrCode}</span>
            <h2 style="margin-top:6px;">Ô Đất Trống Sẵn Sàng Canh Tác</h2>
            <p class="muted-text">Đất đã được cải tạo hữu cơ, lắp ống nhỏ giọt IoT và phủ nhà lưới chống côn trùng.</p>
          </div>
        </div>
        <div class="stage-viewport">
          ${SVG.renderPlant(null, null, plot.moisture)}
        </div>
        <div style="text-align:center; padding: 12px 0;">
          <p class="muted-text" style="margin-bottom:12px;">
            Chọn một giống cây từ kho hạt giống chuẩn VietGAP / Đặc sản hữu cơ để bắt đầu gieo trồng và theo dõi thông tin phát triển theo thời gian thực.
          </p>
          <button class="btn btn-primary" id="inspectorPlantBtn">🌱 Chọn giống gieo vào Ô ${plot.id}</button>
        </div>
      `;
      document.getElementById("inspectorPlantBtn").addEventListener("click", openSeedModal);
      return;
    }

    const currentStage = getCurrentStage(crop, plot.ageDays);
    const activeStageKey = previewStageKey || currentStage.stageKey;
    const activeStage = crop.stages.find((s) => s.stageKey === activeStageKey) || currentStage;
    const isPreviewing = Boolean(previewStageKey && previewStageKey !== currentStage.stageKey);
    const progressPct = getProgressPct(crop, plot.ageDays);
    const heightCm = estimateHeightCm(crop, plot.ageDays);
    const scale = getPackageYieldScale();
    const estYield = (crop.yieldPerPlotKg * scale * (0.65 + (plot.health / 100) * 0.35)).toFixed(2);
    const daysLeft = Math.max(0, crop.cycleDays - plot.ageDays);

    const moistureOk =
      plot.moisture >= crop.idealMoisture[0] && plot.moisture <= crop.idealMoisture[1];
    const nowTime = new Date().toLocaleTimeString("vi-VN", { hour12: false });

    panel.innerHTML = `
      <div class="inspector-top">
        <div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:4px;">
            <span class="badge badge-green">Ô ${plot.id} • ${crop.category}</span>
            <span class="badge badge-blue">${crop.tier}</span>
          </div>
          <h2>${crop.name}</h2>
          <p class="muted-text"><em>${crop.latin}</em> • Chu kỳ ${crop.cycleDays} ngày</p>
        </div>

        <div class="view-switch">
          <button type="button" class="${inspectorViewMode === "game" ? "active" : ""}" data-view="game">🎮 Mô phỏng 2D</button>
          <button type="button" class="${inspectorViewMode === "camera" ? "active" : ""}" data-view="camera">📹 Camera Live</button>
        </div>
      </div>

      ${
        isPreviewing
          ? `<div style="display:flex; justify-content:space-between; align-items:center; background:#e0f2fe; border:1px solid #7dd3fc; padding:7px 11px; border-radius:10px; margin-bottom:10px; font-size:0.8rem;">
               <span>👁️ Đang xem trước giai đoạn: <strong>${activeStage.name}</strong> (Ngày ${activeStage.dayStart}–${activeStage.dayEnd})</span>
               <button class="btn btn-sm btn-outline" id="backToCurrentStageBtn">Về ngày hiện tại</button>
             </div>`
          : ""
      }

      <div class="stage-viewport ${inspectorViewMode === "camera" ? "camera-mode" : ""}">
        ${SVG.renderPlant(crop, activeStage.stageKey, plot.moisture, {
          watering: wateringPlotId === plot.id
        })}
        ${
          inspectorViewMode === "camera"
            ? `<div class="camera-hud">
                 <div class="camera-hud-top">
                   <span class="live-pill"><span class="live-dot"></span> LIVE CAM PTZ-0${state.plots.indexOf(plot) + 1}</span>
                   <span class="cam-tag">Làng ĐH Thủ Đức • ${nowTime}</span>
                 </div>
                 <div class="camera-hud-bottom">
                   <span class="cam-tag">QR: ${plot.qrCode} • Cáp quang + 4G dự phòng</span>
                   <span class="cam-tag">Ẩm đất: ${Math.round(plot.moisture)}% | ${state.envTemp.toFixed(1)}°C</span>
                 </div>
               </div>`
            : ""
        }
      </div>

      <div class="inspector-metrics">
        <div class="metric-box">
          <span>Tuổi cây</span>
          <strong>${plot.ageDays}/${crop.cycleDays} ngày</strong>
        </div>
        <div class="metric-box">
          <span>Chiều cao ước tính</span>
          <strong>${heightCm} cm</strong>
        </div>
        <div class="metric-box">
          <span>Sản lượng dự kiến</span>
          <strong>${estYield} kg</strong>
        </div>
        <div class="metric-box">
          <span>Còn lại thu hoạch</span>
          <strong>${daysLeft === 0 ? "Sẵn sàng!" : `${daysLeft} ngày`}</strong>
        </div>
      </div>

      <div class="growth-chart-box">
        <div class="growth-chart-header">
          <span>📈 Đường cong phát triển sinh khối (${progressPct}% chu kỳ)</span>
          <span class="badge ${moistureOk ? "badge-green" : "badge-amber"}">
            Ẩm đất ${Math.round(plot.moisture)}% (Lý tưởng ${crop.idealMoisture[0]}–${crop.idealMoisture[1]}%)
          </span>
        </div>
        ${buildGrowthCurveSVG(crop, plot.ageDays)}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <strong style="font-size:0.88rem;">5 Giai Đoạn Phát Triển (Nhấp để xem trước)</strong>
        <span class="muted-text" style="font-size:0.75rem;">Sức khỏe cây: <strong>${Math.round(plot.health)}%</strong></span>
      </div>

      <div class="stage-timeline">
        ${crop.stages
          .map((st, idx) => {
            const isCur = st.stageKey === currentStage.stageKey;
            const isPrev = previewStageKey === st.stageKey;
            const isDone = plot.ageDays > st.dayEnd;
            return `
              <div class="stage-step ${isCur ? "current" : ""} ${isPrev ? "previewing" : ""} ${isDone ? "completed" : ""}" data-stage-key="${st.stageKey}">
                <div class="stage-days">Ngày ${st.dayStart}–${st.dayEnd}</div>
                <div class="stage-info">
                  <strong>${idx + 1}. ${st.name}</strong>
                  <p>${st.desc}</p>
                </div>
                <div>
                  ${
                    isCur
                      ? `<span class="badge badge-green">Hiện tại</span>`
                      : isDone
                      ? `<span class="badge badge-outline">✓ Xong</span>`
                      : `<span class="badge badge-outline">Sắp tới</span>`
                  }
                </div>
              </div>
            `;
          })
          .join("")}
      </div>

      <div class="agronomy-box">
        <div><strong>🌿 Dinh dưỡng:</strong> ${crop.nutrition}</div>
        <div><strong>💧 Chế độ chăm sóc:</strong> ${crop.careSummary}</div>
        <div><strong>🛡️ Kiểm soát sâu bệnh:</strong> ${crop.pestNotes}</div>
      </div>
    `;

    panel.querySelectorAll(".view-switch button").forEach((btn) => {
      btn.addEventListener("click", () => {
        inspectorViewMode = btn.dataset.view;
        renderInspector();
      });
    });

    panel.querySelectorAll(".stage-step").forEach((step) => {
      step.addEventListener("click", () => {
        const key = step.dataset.stageKey;
        previewStageKey = key === currentStage.stageKey ? null : key;
        renderInspector();
      });
    });

    const backBtn = document.getElementById("backToCurrentStageBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        previewStageKey = null;
        renderInspector();
      });
    }
  }

  /* ======================== CATALOG TAB ======================== */
  function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    const filtered = DATA.crops.filter((crop) => {
      const catMatch = catalogCategory === "all" || crop.category === catalogCategory;
      const q = catalogSearch.trim().toLowerCase();
      const textMatch =
        !q ||
        crop.name.toLowerCase().includes(q) ||
        crop.nutrition.toLowerCase().includes(q) ||
        crop.recipes.some((r) => r.toLowerCase().includes(q));
      return catMatch && textMatch;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="card section-card" style="grid-column:1/-1;">Không tìm thấy giống cây phù hợp với từ khóa "<strong>${catalogSearch}</strong>".</div>`;
    } else {
      if (!filtered.some((c) => c.id === selectedCatalogCropId)) {
        selectedCatalogCropId = filtered[0].id;
      }
      grid.innerHTML = filtered
        .map(
          (crop) => `
          <div class="crop-card ${crop.id === selectedCatalogCropId ? "active" : ""}" data-crop-id="${crop.id}">
            <div style="display:flex; justify-content:space-between; gap:6px; align-items:center;">
              <span class="badge badge-green">${crop.category}</span>
              <span class="badge ${crop.tier === "Phổ thông" ? "badge-outline" : "badge-amber"}">${crop.tier}</span>
            </div>
            <div class="crop-card-preview">
              ${SVG.renderPlant(crop, "harvest", 72)}
            </div>
            <strong style="font-size:0.96rem;">${crop.name}</strong>
            <div class="plot-meta-row">
              <span>⏱️ ${crop.cycleDays} ngày</span>
              <span>⚖️ ~${(crop.yieldPerPlotKg * getPackageYieldScale()).toFixed(1)} kg/ô</span>
            </div>
          </div>
        `
        )
        .join("");

      grid.querySelectorAll(".crop-card").forEach((card) => {
        card.addEventListener("click", () => {
          selectedCatalogCropId = card.dataset.cropId;
          renderCatalog();
        });
      });
    }

    renderCatalogDetail();
  }

  let catalogStageIdx = 4;
  function renderCatalogDetail() {
    const panel = document.getElementById("catalogDetailPanel");
    const crop = getCrop(selectedCatalogCropId) || DATA.crops[0];
    const st = crop.stages[catalogStageIdx] || crop.stages[4];
    const plot = getSelectedPlot();

    panel.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
        <div>
          <span class="badge badge-blue">${crop.tier} • ${crop.category}</span>
          <h2 style="margin-top:6px;">${crop.name}</h2>
          <p class="muted-text"><em>${crop.latin}</em></p>
        </div>
        <button class="btn btn-primary" id="plantFromCatalogBtn">🌱 Gieo vào Ô ${plot.id}</button>
      </div>

      <div class="stage-viewport" style="height:195px; margin-bottom:10px;">
        ${SVG.renderPlant(crop, st.stageKey, 72)}
      </div>

      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px;">
        ${crop.stages
          .map(
            (stage, idx) => `
            <button class="pill ${idx === catalogStageIdx ? "active" : ""}" data-cat-stage="${idx}">
              ${idx + 1}. ${stage.name}
            </button>
          `
          )
          .join("")}
      </div>

      <div class="card section-card" style="background:var(--surface-alt); margin-bottom:12px; padding:12px 14px;">
        <strong>Giai đoạn ${catalogStageIdx + 1}: ${st.name} (Ngày ${st.dayStart}–${st.dayEnd})</strong>
        <p class="muted-text" style="margin-top:4px;">${st.desc}</p>
      </div>

      <div class="inspector-metrics" style="grid-template-columns: repeat(2, 1fr);">
        <div class="metric-box">
          <span>Độ ẩm đất lý tưởng</span>
          <strong>${crop.idealMoisture[0]}% - ${crop.idealMoisture[1]}%</strong>
        </div>
        <div class="metric-box">
          <span>Nhiệt độ thích hợp</span>
          <strong>${crop.idealTemp[0]}°C - ${crop.idealTemp[1]}°C</strong>
        </div>
        <div class="metric-box">
          <span>Tiết kiệm nước IoT</span>
          <strong class="text-green">${crop.waterSavingsPct}%</strong>
        </div>
        <div class="metric-box">
          <span>Chiều cao trưởng thành</span>
          <strong>${crop.maxHeightCm} cm</strong>
        </div>
      </div>

      <div class="agronomy-box">
        <div><strong>🥗 Dinh dưỡng:</strong> ${crop.nutrition}</div>
        <div><strong>🍲 Gợi ý món ngon:</strong> ${crop.recipes.join(" • ")}</div>
        <div><strong>🛡️ Phòng sâu bệnh:</strong> ${crop.pestNotes}</div>
      </div>
    `;

    panel.querySelectorAll("[data-cat-stage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        catalogStageIdx = Number(btn.dataset.catStage);
        renderCatalogDetail();
      });
    });

    document.getElementById("plantFromCatalogBtn").addEventListener("click", () => {
      plantCropInPlot(plot.id, crop.id);
      switchTab("garden");
    });
  }

  /* ======================== AI AGENT & COMMUNITY TAB ======================== */
  function generateAIReply(userPrompt) {
    const q = userPrompt.toLowerCase();
    const planted = state.plots.filter((p) => p.cropId);

    if (q.includes("kiểm tra") || q.includes("tình trạng") || q.includes("hôm nay") || q.includes("vườn")) {
      if (!planted.length) {
        return "Hiện cả 4 ô vườn của bạn đang trống. Hãy vào tab Vườn Tương Tác hoặc Kho Giống Cây để gieo hạt giống đầu tiên nhé!";
      }
      const lines = state.plots.map((p) => {
        const c = getCrop(p.cropId);
        if (!c) return `• Ô ${p.id}: Đang trống — sẵn sàng gieo giống mới.`;
        const st = getCurrentStage(c, p.ageDays);
        const needWater = p.moisture < c.idealMoisture[0] ? " ⚠️ Cần tưới nhỏ giọt ngay!" : " ✓ Độ ẩm ổn định.";
        const ready = p.ageDays >= c.cycleDays - 2 ? " ✨ ĐÃ ĐẾN KỲ THU HOẠCH!" : "";
        return `• Ô ${p.id} (${c.name}): Ngày ${p.ageDays}/${c.cycleDays} (${st.name}), ẩm đất ${Math.round(p.moisture)}%.${needWater}${ready}`;
      });
      return `Báo cáo cảm biến IoT ngày ${state.day} tại Làng ĐH TP.HCM (${state.envTemp.toFixed(1)}°C):\n${lines.join("\n")}`;
    }

    if (q.includes("thực đơn") || q.includes("nấu") || q.includes("món")) {
      const soonCrops = planted
        .map((p) => ({ plot: p, crop: getCrop(p.cropId) }))
        .filter((item) => item.crop && item.plot.ageDays >= item.crop.cycleDays * 0.45);
      if (!soonCrops.length) {
        return "Các giống cây trong vườn bạn mới gieo nên chưa đến kỳ thu hoạch. Khi cây đạt trên 45% chu kỳ, tôi sẽ tự động thiết kế thực đơn từ chính các loại rau đó!";
      }
      const suggestions = soonCrops
        .map((item) => `• Từ Ô ${item.plot.id} (${item.crop.name}): ${item.crop.recipes.join(" / ")}`)
        .join("\n");
      return `Thực đơn AI cá nhân hóa dựa trên các luống rau sắp/đã thu hoạch của bạn:\n${suggestions}`;
    }

    if (q.includes("sâu") || q.includes("bệnh") || q.includes("hóa chất")) {
      return "MY FARM cam kết giảm 100% hóa chất độc hại theo chuẩn VietGAP/Organic:\n1. Canh tác hoàn toàn trong nhà lưới chống côn trùng tại Làng ĐH.\n2. Dùng chế phẩm sinh học (dịch tỏi ớt, nấm Trichoderma, bẫy dính vàng).\n3. Bạn có thể bấm nút 'Phòng sâu sinh học' ở thanh thao tác để gửi lệnh kiểm tra tới nông dân tại vườn.";
    }

    if (q.includes("gói") || q.includes("giá") || q.includes("thuê")) {
      return (
        "MY FARM có 3 gói thuê vườn minh bạch:\n" +
        "• Gói Trải Nghiệm (Basic - 5m²): 499.000 VNĐ/tháng (8–10kg rau, 2 lần giao).\n" +
        "• Gói Gia Đình (Standard - 7m²): 799.000 VNĐ/tháng (12–15kg rau, 4 lần giao) — phù hợp nhất cho gia đình trẻ 2–4 người.\n" +
        "• Gói Chuyên Biệt (Premier - 10m²): 1.199.000 VNĐ/tháng (18–22kg rau, miễn phí giao hàng, ưu tiên Camera PTZ & AI thực đơn)."
      );
    }

    // Match specific crop name in query
    const matchedCrop = DATA.crops.find((c) => q.includes(c.name.toLowerCase()) || q.includes(c.id.replace("-", " ")));
    if (matchedCrop) {
      return `${matchedCrop.name} (${matchedCrop.latin}) có chu kỳ ${matchedCrop.cycleDays} ngày, độ ẩm lý tưởng ${matchedCrop.idealMoisture[0]}–${matchedCrop.idealMoisture[1]}%.\nChăm sóc: ${matchedCrop.careSummary}\nGợi ý món ngon: ${matchedCrop.recipes.join(", ")}.`;
    }

    return "Tôi đã ghi nhận câu hỏi của bạn! Bạn có thể hỏi tôi về: tình trạng từng ô vườn hôm nay, gợi ý thực đơn nấu ăn từ rau sắp thu hoạch, cách phòng sâu bệnh hữu cơ, hoặc thông tin các gói thuê vườn Basic/Standard/Premier.";
  }

  function renderAICommunity() {
    const chatBox = document.getElementById("aiChatMessages");
    chatBox.innerHTML = state.chatHistory
      .map((m) => `<div class="chat-msg ${m.role}">${m.text}</div>`)
      .join("");
    chatBox.scrollTop = chatBox.scrollHeight;

    // Menu suggestions
    const menuEl = document.getElementById("aiMenuSuggestions");
    const readyOrSoon = state.plots
      .map((p) => ({ plot: p, crop: getCrop(p.cropId) }))
      .filter((x) => x.crop && x.plot.ageDays >= Math.floor(x.crop.cycleDays * 0.45));

    if (!readyOrSoon.length) {
      menuEl.innerHTML = `<p class="muted-text">Chưa có luống rau sắp thu hoạch. Hãy bấm "+3 Ngày" ở tab Vườn Tương Tác để xem gợi ý thực đơn tự động.</p>`;
    } else {
      menuEl.innerHTML = readyOrSoon
        .map(
          ({ plot, crop }) => `
          <div class="list-card">
            <div>
              <strong>${crop.recipes[0]}</strong>
              <div class="muted-text">Nguyên liệu từ Ô ${plot.id} (${crop.name} • Ngày ${plot.ageDays}/${crop.cycleDays})</div>
            </div>
            <span class="badge badge-green">Gợi ý AI</span>
          </div>
        `
        )
        .join("");
    }

    // Harvest Basket
    const basketEl = document.getElementById("harvestBasketList");
    if (!state.harvestBasket.length) {
      basketEl.innerHTML = `<p class="muted-text">Chưa có đợt thu hoạch nào.</p>`;
    } else {
      basketEl.innerHTML = state.harvestBasket
        .map(
          (item) => `
          <div class="list-card">
            <div>
              <strong>${item.cropName} (${item.weightKg.toFixed(1)} kg)</strong>
              <div class="muted-text">${item.dateText} • Mã ${item.qr} • ${item.status}</div>
            </div>
            <span class="badge badge-blue">QR Hợp lệ</span>
          </div>
        `
        )
        .join("");
    }

    // Community Exchange
    const commEl = document.getElementById("communityExchangeList");
    commEl.innerHTML = state.communityListings
      .map(
        (ex) => `
        <div class="list-card">
          <div>
            <strong>${ex.cropName} (${ex.weightKg.toFixed(1)} kg)</strong>
            <div class="muted-text">${ex.owner} • ${ex.want}</div>
          </div>
          <button class="btn btn-sm ${ex.claimed ? "btn-outline" : "btn-primary"}" data-claim-id="${ex.id}" ${
          ex.claimed ? "disabled" : ""
        }>
            ${ex.claimed ? "✓ Đã nhận" : "Nhận / Đổi"}
          </button>
        </div>
      `
      )
      .join("");

    commEl.querySelectorAll("[data-claim-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.communityListings.find((x) => x.id === btn.dataset.claimId);
        if (item && !item.claimed) {
          item.claimed = true;
          state.harvestBasket.unshift({
            id: `EX-${Date.now()}`,
            cropName: `${item.cropName} (Trao đổi cộng đồng)`,
            plotId: "CĐ",
            weightKg: item.weightKg,
            qr: `QR-EX-${Math.floor(1000 + Math.random() * 9000)}`,
            dateText: `Ngày ${state.day}`,
            status: "Ghép đơn giao chung"
          });
          addLog(`Nhận trao đổi ${item.weightKg} kg ${item.cropName} từ ${item.owner}.`);
          saveState();
          renderTopHeader();
          renderAICommunity();
          renderDigitalLog();
          showToast(`🤝 Đã xác nhận trao đổi ${item.cropName}!`);
        }
      });
    });
  }

  /* ======================== PROJECT INFO TAB ======================== */
  function renderProjectTab() {
    const p = DATA.project;
    document.getElementById("projectInnovations").innerHTML = p.innovations
      .map(
        (item, idx) => `
        <div class="innovation-item">
          <strong>${idx + 1}. ${item.title}</strong>
          <p class="muted-text">${item.desc}</p>
        </div>
      `
      )
      .join("");

    document.getElementById("projectImpacts").innerHTML = p.impacts
      .map(
        (imp) => `
        <div class="impact-card">
          <span class="muted-text">${imp.label}</span>
          <strong>${imp.value}</strong>
          <small class="muted-text">${imp.note}</small>
        </div>
      `
      )
      .join("");

    document.getElementById("projectPackagesGrid").innerHTML = DATA.packages
      .map(
        (pkg) => `
        <div class="package-card ${pkg.id === state.packageId ? "active" : ""}">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="badge badge-green">${pkg.area}</span>
            ${pkg.id === state.packageId ? `<span class="badge badge-blue">Đang sử dụng</span>` : ""}
          </div>
          <h3>${pkg.name}</h3>
          <div class="package-price">${pkg.priceText}</div>
          <p class="muted-text">• Cam kết: <strong>${pkg.yieldCommit}</strong></p>
          <p class="muted-text">• ${pkg.harvestFreq}</p>
          <p class="muted-text">• Vận chuyển: ${pkg.shipFee}</p>
          <p class="muted-text">• ${pkg.cameraFeature}</p>
          <p class="muted-text">• ${pkg.aiFeature}</p>
          <button class="btn ${pkg.id === state.packageId ? "btn-outline" : "btn-primary"}" data-choose-pkg="${pkg.id}" style="margin-top:auto;">
            ${pkg.id === state.packageId ? "✓ Đang áp dụng ở Vườn" : "Áp dụng gói này"}
          </button>
        </div>
      `
      )
      .join("");

    document.querySelectorAll("[data-choose-pkg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyPackage(btn.dataset.choosePkg);
        switchTab("garden");
      });
    });

    document.getElementById("projectRoadmap").innerHTML = p.roadmap
      .map(
        (r) => `
        <div class="roadmap-item">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
            <span class="badge badge-green">${r.phase}</span>
            <span class="badge badge-outline">${r.time}</span>
          </div>
          <strong>${r.title}</strong>
          <p class="muted-text">${r.kpi}</p>
        </div>
      `
      )
      .join("");

    document.getElementById("projectTeamTable").innerHTML = `
      <thead>
        <tr>
          <th>STT</th>
          <th>Họ &amp; Tên</th>
          <th>Khoa</th>
          <th>Vai trò</th>
          <th>Phần việc</th>
        </tr>
      </thead>
      <tbody>
        ${p.members
          .map(
            (m) => `
            <tr>
              <td>${m.stt}</td>
              <td><strong>${m.name}</strong></td>
              <td>${m.faculty}</td>
              <td><span class="badge ${m.role === "Trưởng nhóm" ? "badge-green" : "badge-outline"}">${m.role}</span></td>
              <td>${m.task}</td>
            </tr>
          `
          )
          .join("")}
      </tbody>
    `;
  }

  /* ======================== ACTIONS & SIMULATION ======================== */
  function applyPackage(pkgId) {
    state.packageId = pkgId;
    const pkg = getPackage(pkgId);
    addLog(`Chuyển sang ${pkg.name} (${pkg.area} • Cam kết ${pkg.yieldCommit}).`);
    saveState();
    renderAll();
    showToast(`📦 Đã kích hoạt ${pkg.name}!`);
  }

  function plantCropInPlot(plotId, cropId) {
    const plot = state.plots.find((p) => p.id === plotId);
    const crop = getCrop(cropId);
    if (!plot || !crop) return;

    plot.cropId = crop.id;
    plot.ageDays = 0;
    plot.moisture = Math.round((crop.idealMoisture[0] + crop.idealMoisture[1]) / 2);
    plot.nutrient = 92;
    plot.health = 98;
    plot.bioShield = true;
    state.selectedPlotId = plot.id;
    previewStageKey = null;

    addLog(`Gieo hạt giống ${crop.name} vào Ô ${plot.id} (đã đồng bộ lệnh tới nông dân tại vườn).`);
    saveState();
    renderAll();
    showToast(`🌱 Đã gieo ${crop.name} vào Ô ${plot.id}!`);
  }

  function waterSelectedPlot() {
    const plot = getSelectedPlot();
    const crop = getCrop(plot.cropId);
    if (!crop) return;

    plot.moisture = Math.min(95, plot.moisture + 18);
    plot.health = Math.min(100, plot.health + 2);
    wateringPlotId = plot.id;
    addLog(`Kích hoạt tưới nhỏ giọt IoT cho Ô ${plot.id} (${crop.name}) -> độ ẩm ${Math.round(plot.moisture)}%.`);
    saveState();
    renderAllGarden();
    showToast(`💧 Đã tưới nhỏ giọt Ô ${plot.id}! Độ ẩm: ${Math.round(plot.moisture)}%`);

    setTimeout(() => {
      wateringPlotId = null;
      renderPlotsGrid();
      renderInspector();
    }, 1800);
  }

  function fertilizeSelectedPlot() {
    const plot = getSelectedPlot();
    const crop = getCrop(plot.cropId);
    if (!crop) return;

    plot.nutrient = Math.min(100, plot.nutrient + 20);
    plot.health = Math.min(100, plot.health + 3);
    addLog(`Bón phân trùn quế hữu cơ định kỳ cho Ô ${plot.id} (${crop.name}).`);
    saveState();
    renderAllGarden();
    showToast(`🌿 Đã bón phân hữu cơ Ô ${plot.id}! Dinh dưỡng: ${Math.round(plot.nutrient)}%`);
  }

  function bioProtectSelectedPlot() {
    const plot = getSelectedPlot();
    const crop = getCrop(plot.cropId);
    if (!crop) return;

    plot.bioShield = true;
    plot.health = Math.min(100, plot.health + 5);
    addLog(`Kiểm tra nhà lưới & phun chế phẩm sinh học phòng sâu bệnh cho Ô ${plot.id}.`);
    saveState();
    renderAllGarden();
    showToast(`🛡️ Ô ${plot.id} đã được tăng cường bảo vệ sinh học!`);
  }

  function advanceDays(days) {
    state.day += days;
    state.envTemp = 26 + Math.sin(state.day * 0.7) * 2.4;
    state.envAirHumidity = 65 + Math.cos(state.day * 0.5) * 6;

    const readyAlerts = [];
    state.plots.forEach((plot) => {
      const crop = getCrop(plot.cropId);
      if (!crop) return;

      const prevReady = plot.ageDays >= crop.cycleDays - 2;
      plot.ageDays = Math.min(crop.cycleDays, plot.ageDays + days);
      plot.moisture = Math.max(32, plot.moisture - days * 5.2);
      plot.nutrient = Math.max(35, plot.nutrient - days * 3.1);

      if (plot.moisture < crop.idealMoisture[0] - 12) {
        plot.health = Math.max(60, plot.health - days * 2.5);
      } else {
        plot.health = Math.min(100, plot.health + days * 0.8);
      }

      if (!prevReady && plot.ageDays >= crop.cycleDays - 2) {
        readyAlerts.push(`Ô ${plot.id} (${crop.name})`);
      }
    });

    if (readyAlerts.length) {
      addLog(`Thông báo thu hoạch: ${readyAlerts.join(", ")} đã đạt chuẩn thu hoạch!`);
      showToast(`✨ ${readyAlerts.join(", ")} đã sẵn sàng thu hoạch!`);
    } else {
      addLog(`Tua nhanh +${days} ngày vận hành (Ngày ${state.day}). Các cảm biến IoT đã cập nhật.`);
    }

    saveState();
    renderAll();
  }

  /* ======================== MODALS ======================== */
  function openSeedModal() {
    const plot = getSelectedPlot();
    document.getElementById("seedModalTitle").textContent = `🌱 Chọn Giống Cây Gieo Vào Ô ${plot.id}`;
    const grid = document.getElementById("seedModalGrid");
    const scale = getPackageYieldScale();

    grid.innerHTML = DATA.crops
      .map(
        (crop) => `
        <div class="crop-card" data-pick-crop="${crop.id}">
          <div style="display:flex; justify-content:space-between; gap:6px;">
            <span class="badge badge-green">${crop.category}</span>
            <span class="badge ${crop.tier === "Phổ thông" ? "badge-outline" : "badge-amber"}">${crop.tier}</span>
          </div>
          <div class="crop-card-preview">${SVG.renderPlant(crop, "harvest", 72)}</div>
          <strong>${crop.name}</strong>
          <div class="plot-meta-row">
            <span>⏱️ ${crop.cycleDays} ngày</span>
            <span>⚖️ ~${(crop.yieldPerPlotKg * scale).toFixed(1)} kg</span>
          </div>
          <p class="muted-text" style="font-size:0.76rem;">${crop.nutrition}</p>
          <button class="btn btn-primary btn-sm" style="margin-top:auto;">Gieo giống này</button>
        </div>
      `
      )
      .join("");

    grid.querySelectorAll("[data-pick-crop]").forEach((card) => {
      card.addEventListener("click", () => {
        plantCropInPlot(plot.id, card.dataset.pickCrop);
        closeModal("seedModal");
      });
    });

    document.getElementById("seedModal").hidden = false;
  }

  function openHarvestModal() {
    const plot = getSelectedPlot();
    const crop = getCrop(plot.cropId);
    if (!crop) return;

    const scale = getPackageYieldScale();
    const weight = Number((crop.yieldPerPlotKg * scale * (0.7 + (plot.health / 100) * 0.3)).toFixed(2));
    const qrBatch = `QR-MF-${state.day}${plot.id}-${Math.floor(100 + Math.random() * 899)}`;
    const pkg = getPackage(state.packageId);

    document.getElementById("harvestModalBody").innerHTML = `
      <div class="qr-ticket">
        <div class="qr-box">${renderQRPatternSVG(qrBatch)}</div>
        <div>
          <span class="badge badge-green">Đạt chuẩn hữu cơ VietGAP • Không hóa chất</span>
          <h3 style="margin:6px 0 4px;">${crop.name} — ${weight} kg</h3>
          <p class="muted-text">Chủ vườn: <strong>${state.ownerName}</strong> (${state.gardenName})</p>
          <p class="muted-text">Nguồn gốc: Ô ${plot.id} • Làng ĐH Quốc gia TP.HCM • Mã: <strong>${qrBatch}</strong></p>
          <p class="muted-text">Vận chuyển (${pkg.name}): <strong>${pkg.shipFee}</strong></p>
        </div>
      </div>

      <div class="agronomy-box" style="margin-bottom:14px;">
        <strong>🍲 Thực đơn gợi ý cho đợt thu hoạch này:</strong>
        <div>${crop.recipes.map((r) => `• ${r}`).join("<br>")}</div>
      </div>

      <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:flex-end;">
        <button class="btn btn-outline" id="shareHarvestBtn">🤝 Đăng lên Sàn trao đổi dư thừa</button>
        <button class="btn btn-primary" id="deliverHarvestBtn">🚚 Đóng gói giấy &amp; Giao tận nhà</button>
      </div>
    `;

    document.getElementById("deliverHarvestBtn").addEventListener("click", () => {
      finalizeHarvest(plot, crop, weight, qrBatch, false);
    });
    document.getElementById("shareHarvestBtn").addEventListener("click", () => {
      finalizeHarvest(plot, crop, weight, qrBatch, true);
    });

    document.getElementById("harvestModal").hidden = false;
  }

  function finalizeHarvest(plot, crop, weight, qrBatch, shareToCommunity) {
    if (shareToCommunity) {
      state.communityListings.unshift({
        id: `EX-${Date.now()}`,
        owner: `${state.ownerName} (Ô ${plot.id})`,
        cropName: crop.name,
        weightKg: weight,
        want: "Trao đổi rau sạch cùng khu vực",
        claimed: false
      });
      addLog(`Đăng ${weight} kg ${crop.name} (Ô ${plot.id}) lên Sàn trao đổi cộng đồng.`);
      showToast(`🤝 Đã đăng ${weight} kg ${crop.name} lên Sàn trao đổi!`);
    } else {
      state.harvestBasket.unshift({
        id: `HV-${Date.now()}`,
        cropName: crop.name,
        plotId: plot.id,
        weightKg: weight,
        qr: qrBatch,
        dateText: `Ngày ${state.day}`,
        status: "Đã lên lịch giao tận nhà"
      });
      addLog(`Thu hoạch định danh ${weight} kg ${crop.name} tại Ô ${plot.id} (Mã ${qrBatch}).`);
      showToast(`🚚 Đã đóng gói ${weight} kg ${crop.name} để giao tận nhà!`);
    }

    // Reset plot to empty ready for next crop
    plot.cropId = null;
    plot.ageDays = 0;
    plot.moisture = 66;
    plot.nutrient = 82;
    previewStageKey = null;

    closeModal("harvestModal");
    saveState();
    renderAll();
  }

  function closeModal(id) {
    document.getElementById(id).hidden = true;
  }

  /* ======================== NAVIGATION & EVENTS ======================== */
  function switchTab(tabId) {
    document.querySelectorAll(".nav-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${tabId}`);
    });
  }

  function renderAllGarden() {
    renderTopHeader();
    renderPlotsGrid();
    renderInspector();
    renderDigitalLog();
  }

  function renderAll() {
    renderAllGarden();
    renderCatalog();
    renderAICommunity();
    renderProjectTab();
  }

  function bindEvents() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.getElementById("brandHomeBtn").addEventListener("click", () => switchTab("garden"));

    document.getElementById("packageQuickSelect").addEventListener("change", (e) => {
      applyPackage(e.target.value);
    });

    document.getElementById("editGardenNameBtn").addEventListener("click", () => {
      const next = window.prompt("Nhập tên khu vườn của bạn:", state.gardenName);
      if (next && next.trim()) {
        state.gardenName = next.trim();
        saveState();
        renderTopHeader();
        showToast("✏️ Đã cập nhật tên khu vườn!");
      }
    });

    document.getElementById("advance1DayBtn").addEventListener("click", () => advanceDays(1));
    document.getElementById("advance3DaysBtn").addEventListener("click", () => advanceDays(3));

    const autoBtn = document.getElementById("toggleAutoSimBtn");
    autoBtn.addEventListener("click", () => {
      if (autoSimTimer) {
        clearInterval(autoSimTimer);
        autoSimTimer = null;
        autoBtn.textContent = "▶ Mô phỏng tự động";
        autoBtn.classList.remove("btn-running");
      } else {
        autoBtn.textContent = "⏸ Dừng mô phỏng";
        autoBtn.classList.add("btn-running");
        autoSimTimer = setInterval(() => advanceDays(1), 2200);
        showToast("▶ Đang chạy mô phỏng sinh trưởng tự động (+1 ngày / 2.2s)");
      }
    });

    document.getElementById("btnPlantSeed").addEventListener("click", openSeedModal);
    document.getElementById("btnWaterPlot").addEventListener("click", waterSelectedPlot);
    document.getElementById("btnFertilizePlot").addEventListener("click", fertilizeSelectedPlot);
    document.getElementById("btnBioProtect").addEventListener("click", bioProtectSelectedPlot);
    document.getElementById("btnHarvestPlot").addEventListener("click", openHarvestModal);

    document.getElementById("resetDemoBtn").addEventListener("click", () => {
      if (autoSimTimer) {
        clearInterval(autoSimTimer);
        autoSimTimer = null;
        autoBtn.textContent = "▶ Mô phỏng tự động";
        autoBtn.classList.remove("btn-running");
      }
      state = createDefaultState();
      previewStageKey = null;
      saveState();
      renderAll();
      showToast("↺ Đã khôi phục dữ liệu vườn mẫu MY FARM!");
    });

    // Catalog filters
    document.querySelectorAll("#catalogCategoryFilters .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("#catalogCategoryFilters .pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        catalogCategory = pill.dataset.cat;
        renderCatalog();
      });
    });

    document.getElementById("catalogSearchInput").addEventListener("input", (e) => {
      catalogSearch = e.target.value;
      renderCatalog();
    });

    // AI Chatbot
    document.getElementById("aiChatForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("aiChatInput");
      const text = input.value.trim();
      if (!text) return;

      state.chatHistory.push({ role: "user", text });
      state.chatHistory.push({ role: "bot", text: generateAIReply(text) });
      input.value = "";
      saveState();
      renderAICommunity();
    });

    document.querySelectorAll("#aiQuickPrompts .chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const promptText = btn.dataset.prompt;
        state.chatHistory.push({ role: "user", text: promptText });
        state.chatHistory.push({ role: "bot", text: generateAIReply(promptText) });
        saveState();
        renderAICommunity();
      });
    });

    // Close modals
    document.querySelectorAll(".close-modal-btn").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    renderAll();
  });
})();
