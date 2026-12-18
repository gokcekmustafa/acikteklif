"use strict";
// @ts-nocheck
const API_BASE = "";
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80";
const VEHICLE_CONDITION_DEFAULT_STATUS = "ORIGINAL";
const VEHICLE_CONDITION_PARTS = [
    { key: "on_tampon", label: "On Tampon" },
    { key: "kaput", label: "Kaput" },
    { key: "sol_on_camurluk", label: "Sol On Camurluk" },
    { key: "sag_on_camurluk", label: "Sag On Camurluk" },
    { key: "sol_on_kapi", label: "Sol On Kapi" },
    { key: "sag_on_kapi", label: "Sag On Kapi" },
    { key: "tavan", label: "Tavan" },
    { key: "sol_arka_kapi", label: "Sol Arka Kapi" },
    { key: "sag_arka_kapi", label: "Sag Arka Kapi" },
    { key: "sol_arka_camurluk", label: "Sol Arka Camurluk" },
    { key: "sag_arka_camurluk", label: "Sag Arka Camurluk" },
    { key: "bagaj", label: "Bagaj" },
    { key: "arka_tampon", label: "Arka Tampon" },
];
const VEHICLE_CONDITION_PART_PATHS = {
    on_tampon: "M 359 124 C 363 132 381 131 395 126 C 404 123 408 121 414 121 L 535 121 C 542 121 548 125 557 128 C 570 132 585 131 588 123 C 591 127 593 134 593 148 L 592 169 C 591 177 590 182 585 184 C 554 185.4 531 185.4 475 185.4 C 419 185.4 389 185.2 365 184 C 359 182 357 176 356 169 L 355 145 C 355 135 355 129 359 124 Z M 407 137 C 411 132 421 126.5 426 125 L 523 125 C 530 125 539 133 541 137 C 540 143 529 157 523 162 C 520 165 515 165.5 507 165.5 L 442 165.5 C 434 165.5 425 165 421 160 C 415 154 408 143 407 137 Z M 366 145 C 372 146 388 150 393 155 L 399 164 C 390 170 378 174 365 172 C 359 169 361 158 366 145 Z M 580 145 C 585 150 588 166 585 171 C 575 174 562 169 548 164 L 554 155 C 560 151 574 147 580 145 Z M 402 177 C 409 173 418 168.5 430 168.5 L 518 168.5 C 530 168.5 540 173 548 177 L 402 177 Z",
    kaput: "M 405 229 C 427 216 450 214 475 214 C 505 214 531 217 545 229 C 567 242 582 260 588 281 C 593 301 592 330 588 349 L 579 364 C 568 355 550 350 531 347 C 494 341 450 341 417 347 C 393 351 378 357 370 365 C 361 354 356 343 356 328 C 354 300 359 278 369 262 C 379 247 392 237 405 229 Z",
    sol_on_camurluk: "M 101 173 C 110 169 124 167 139 168 C 136 181 136 202 143 221 L 161 247 C 160 219 163 188 166 170 C 176 184 182 211 187 244 C 193 282 197 319 194 347 C 192 360 185 374 177 383 C 158 377 119 374 84 382 L 84 365 C 123 368 152 343 156 309 C 160 279 132 248 103 244 L 78 244 C 81 214 89 187 101 173 Z",
    sag_on_camurluk: "M 849 173 C 840 169 826 167 811 168 C 814 181 814 202 807 221 L 789 247 C 790 219 787 188 784 170 C 774 184 768 211 763 244 C 757 282 753 319 756 347 C 758 360 765 374 773 383 C 792 377 831 374 866 382 L 866 365 C 827 368 798 343 794 309 C 790 279 818 248 847 244 L 872 244 C 869 214 861 187 849 173 Z",
    sol_on_kapi: "M 85 383 C 111 377 149 374 176 384 L 178 399 C 171 405 171 423 177 432 L 179 535 C 153 530 115 530 85 532 Z",
    sag_on_kapi: "M 865 383 C 839 377 801 374 774 384 L 772 399 C 779 405 779 423 773 432 L 771 535 C 797 530 835 530 865 532 Z",
    tavan: "M 390 453 C 414 447 444 444 475 444 C 507 444 537 447 560 453 C 552 482 548 520 547 560 C 546 604 548 650 552 687 C 530 693 502 696 475 696 C 447 696 419 693 398 687 C 402 650 404 604 403 560 C 401 520 397 482 390 453 Z",
    sol_arka_kapi: "M 85 533 C 115 531 153 531 179 537 L 182 661 C 181 673 176 681 169 681 C 157 679 143 667 124 656 C 108 648 94 646 85 642 Z",
    sag_arka_kapi: "M 865 533 C 835 531 797 531 771 537 L 768 661 C 769 673 774 681 781 681 C 793 679 807 667 826 656 C 842 648 856 646 865 642 Z",
    sol_arka_camurluk: "M 85 644 C 108 649 128 658 148 672 C 159 680 170 686 178 679 C 183 675 183 665 183 655 L 183 619 C 189 645 199 674 207 696 C 210 713 204 743 198 766 C 194 781 192 809 190 836 C 186 842 180 844 175 839 L 170 790 C 168 780 164 771 160 775 C 150 783 146 807 141 827 C 136 842 122 853 108 856 L 86 853 C 81 833 77 803 75 777 C 108 789 140 766 152 737 C 166 704 148 669 119 658 C 107 653 96 652 85 653 Z",
    sag_arka_camurluk: "M 865 644 C 842 649 822 658 802 672 C 791 680 780 686 772 679 C 767 675 767 665 767 655 L 767 619 C 761 645 751 674 743 696 C 740 713 746 743 752 766 C 756 781 758 809 760 836 C 764 842 770 844 775 839 L 780 790 C 782 780 786 771 790 775 C 800 783 804 807 809 827 C 814 842 828 853 842 856 L 864 853 C 869 833 873 803 875 777 C 842 789 810 766 798 737 C 784 704 802 669 831 658 C 843 653 854 652 865 653 Z",
    bagaj: "M 387.9 776.3 C 410.2 785.2 441.7 790.6 474.6 790.6 C 506.8 790.6 540.5 785.8 560.6 776.7 C 564.6 783.5 564 794.8 563.8 808.5 C 562.2 822.2 551.4 831.1 535.9 836.2 C 518.3 842 493.9 844.3 474.6 844.1 C 450.9 844 425.1 841 409.6 835.2 C 394.3 829.8 385.2 820.9 384.6 807.1 C 384 795.2 384.4 783.6 387.9 776.3 Z",
    arka_tampon: "M 350.8 963.6 C 355.7 967.5 359.4 968.8 365.7 969 L 389.8 969 C 392.5 977.3 395.3 984.5 404.7 987.2 C 420 991.1 449 991 474.4 991 C 500 991 533.4 990.9 544.6 987.1 C 551.5 985 554.3 977.7 557 969 L 584.2 969 C 590.8 969 594.1 965.3 596.2 961.8 C 599.1 970.6 600 978.5 599.2 990 C 598.7 1007.9 596.2 1027 591.3 1038.3 C 589.2 1043 581.5 1041.6 570.4 1038.4 C 558 1035.7 550.6 1036.9 539 1037 L 410 1037 C 399 1037 389 1035.6 378.3 1038.5 C 369.9 1041 361 1043.3 358.1 1038.6 C 351.9 1028.7 349.1 1006.4 349.1 986.7 C 348.8 977 349.1 968.3 350.8 963.6 Z M 366.5 1019.5 C 368.5 1015.9 375 1015.5 383 1015.5 L 399.8 1015 C 396.7 1019.8 393 1021.3 386.9 1021.3 L 365.4 1021.6 Z M 548.6 1015 L 567.5 1015.6 C 577.4 1015.7 580 1018 581.8 1021.7 L 562.1 1021.3 C 555.1 1021.2 551.6 1019.1 548.6 1015 Z M 380.7 1036.4 C 388 1028.5 398.5 1024.5 411 1024.5 L 540.2 1024.5 C 554 1024.5 563.5 1030 570.2 1036.4 Z",
};
const VEHICLE_CONDITION_TEXT_POSITIONS = {
    on_tampon: [375, 137.5],
    kaput: [475, 293.5],
    sol_on_camurluk: [170, 290],
    sag_on_camurluk: [780, 290],
    sol_on_kapi: [130, 460],
    sag_on_kapi: [820, 460],
    tavan: [475, 546.5],
    sol_arka_kapi: [130, 600],
    sag_arka_kapi: [820, 600],
    sol_arka_camurluk: [169, 756],
    sag_arka_camurluk: [781, 756],
    bagaj: [475, 816.5],
    arka_tampon: [475, 1004.5],
};
const VEHICLE_CONDITION_LAYOUT_MAX_OFFSET = 200;
const VEHICLE_CONDITION_SCALE_MIN = 0.7;
const VEHICLE_CONDITION_SCALE_MAX = 1.7;
const VEHICLE_CONDITION_SCALE_DEFAULT = 1;
const VEHICLE_CONDITION_SCALE_CENTER = [475, 560];
const VEHICLE_EXPERTISE_STRUCTURE_FIELDS = [
    { key: "sag_podye", label: "Sağ Podye", legacyKeys: ["sag_sol_podye"] },
    { key: "sol_podye", label: "Sol Podye", legacyKeys: ["sag_sol_podye"] },
    { key: "sag_kilic_saci", label: "Sağ Kılıç Sacı", legacyKeys: ["sag_sol_kilic_saci"] },
    { key: "sol_kilic_saci", label: "Sol Kılıç Sacı", legacyKeys: ["sag_sol_kilic_saci"] },
    { key: "on_ic_direkler", label: "Ön İç Direkler" },
    { key: "orta_ic_direkler_arka_kilit_karsiliklari", label: "Orta İç Direkler ve Arka Kilit Karşılıkları" },
    { key: "on_panel_arka_panel", label: "Ön Panel - Arka Panel" },
    { key: "sag_marsbiyel", label: "Sağ Marşbiyel", legacyKeys: ["sag_sol_marsbiyel"] },
    { key: "sol_marsbiyel", label: "Sol Marşbiyel", legacyKeys: ["sag_sol_marsbiyel"] },
    { key: "sag_ust_direkler_frangart", label: "Sağ Üst Direkler (Frangart)", legacyKeys: ["sag_sol_ust_direkler_frangart"] },
    { key: "sol_ust_direkler_frangart", label: "Sol Üst Direkler (Frangart)", legacyKeys: ["sag_sol_ust_direkler_frangart"] },
];
const VEHICLE_EXPERTISE_MECHANICAL_FIELDS = [
    { key: "motor_alt_ust_yag_kacagi", label: "Motor Alt/Üst Yağ Kaçağı" },
    { key: "sanziman", label: "Şanzıman" },
    { key: "turbo", label: "Turbo" },
    { key: "radyator", label: "Radyatör" },
    { key: "intercooler", label: "Intercooler" },
    { key: "on_arka_takim", label: "Ön ve Arka Takım" },
];
const state = {
    lotNo: "",
    item: null,
    gallery: [],
    activeImageIndex: 0,
    activeTab: "basic",
    vehicleConditionLayout: createDefaultVehicleConditionLayout(),
    vehicleConditionScale: VEHICLE_CONDITION_SCALE_DEFAULT,
    accessDenied: false,
    accessDeniedMessage: "",
};
const elements = {
    auctionTitle: document.getElementById("auctionTitle"),
    auctionMeta: document.getElementById("auctionMeta"),
    galleryMainImage: document.getElementById("galleryMainImage"),
    galleryThumbs: document.getElementById("galleryThumbs"),
    galleryPrevBtn: document.getElementById("galleryPrevBtn"),
    galleryNextBtn: document.getElementById("galleryNextBtn"),
    tabNav: document.getElementById("tabNav"),
    basicInfoGrid: document.getElementById("basicInfoGrid"),
    auctionInfoGrid: document.getElementById("auctionInfoGrid"),
    descriptionBox: document.getElementById("descriptionBox"),
    expertiseConditionMap: document.getElementById("expertiseConditionMap"),
    expertiseStructureList: document.getElementById("expertiseStructureList"),
    expertiseMechanicalList: document.getElementById("expertiseMechanicalList"),
    documentFiles: document.getElementById("documentFiles"),
};
init();
async function init() {
    state.lotNo = resolveLotNoFromUrl();
    if (!state.lotNo) {
        showPageError("İhale no bulunamadı.");
        return;
    }
    bindEvents();
    try {
        await loadAuctionDetail();
    }
    catch (error) {
        console.error(error);
        showPageError(error?.message || "Sayfa yüklenemedi.");
        return;
    }
    if (state.accessDenied) {
        renderLockedPage();
        return;
    }
    renderAll();
}
function bindEvents() {
    elements.tabNav.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-tab]");
        if (!button)
            return;
        state.activeTab = String(button.dataset.tab || "basic");
        renderTabs();
    });
    elements.galleryThumbs.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-image-index]");
        if (!button)
            return;
        const index = Number(button.dataset.imageIndex || 0);
        if (!Number.isFinite(index))
            return;
        setActiveImage(index);
    });
    elements.galleryPrevBtn.addEventListener("click", () => {
        setActiveImage(state.activeImageIndex - 1);
    });
    elements.galleryNextBtn.addEventListener("click", () => {
        setActiveImage(state.activeImageIndex + 1);
    });
}
async function loadAuctionDetail() {
    const response = await fetch(`/api/auctions/${encodeURIComponent(state.lotNo)}`, { credentials: "same-origin" });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        if (data.requiresMembership) {
            state.accessDenied = true;
            state.accessDeniedMessage = data.error || "Bu ilanın detaylarını görüntülemek için üye olmalısınız.";
            state.item = null;
            return;
        }
        throw new Error(data.error || `İstek başarısız (${response.status})`);
    }
    const item = data.item || {};
    const gallery = normalizeGallery(item.gallery || item.gallery_json || [], item.image_url);
    const documentFiles = normalizeFiles(item.document_files || item.document_files_json || []);
    const equipment = splitEquipment(String(item.extra_equipment || ""));
    const vehicleConditionMap = normalizeVehicleConditionMap(item.vehicle_condition_map_json || item.vehicle_condition_map || item.vehicleConditionMap || {});
    const vehicleExpertiseMeta = normalizeVehicleExpertiseMeta(item.vehicle_expertise_meta_json || item.vehicle_expertise_meta || item.vehicleExpertiseMeta || {});
    state.item = {
        ...item,
        lot_no: String(item.lot_no || state.lotNo || "").toUpperCase(),
        gallery,
        document_files: documentFiles,
        vehicle_condition_map: vehicleConditionMap,
        vehicle_expertise_meta: vehicleExpertiseMeta,
        equipment,
    };
    state.vehicleConditionLayout = normalizeVehicleConditionLayout(data.vehicleConditionLayout || item.vehicle_condition_layout || {});
    state.vehicleConditionScale = normalizeVehicleConditionScale(data.vehicleConditionScale);
    state.gallery = gallery;
    state.activeImageIndex = 0;
}
function renderAll() {
    const item = state.item;
    if (!item) {
        showPageError("İhale verisi bulunamadı.");
        return;
    }
    elements.auctionTitle.textContent = `${item.title || "İhale"} (${item.lot_no || "-"})`;
    elements.auctionMeta.textContent = `${item.product_group || "Genel"} / ${item.category || "Genel"} | ${item.city || "-"}`;
    renderGallery();
    renderTabs();
    renderInfoCards();
    renderDescription();
    renderVehicleConditionMap();
    renderDocumentFiles();
}
function renderTabs() {
    const tabButtons = Array.from(elements.tabNav.querySelectorAll("button[data-tab]"));
    for (const button of tabButtons) {
        const tab = String(button.dataset.tab || "");
        button.classList.toggle("active", tab === state.activeTab);
    }
    const panels = Array.from(document.querySelectorAll(".tabPanel[data-panel]"));
    for (const panel of panels) {
        const key = String(panel.getAttribute("data-panel") || "");
        panel.classList.toggle("hide", key !== state.activeTab);
    }
}
function renderGallery() {
    if (!state.gallery || state.gallery.length < 1) {
        state.gallery = [DEFAULT_IMAGE];
    }
    setActiveImage(state.activeImageIndex);
    elements.galleryThumbs.innerHTML = state.gallery
        .map((src, index) => `
        <button class="thumbBtn ${index === state.activeImageIndex ? "active" : ""}" type="button" data-image-index="${index}">
          <img src="${escapeHtml(src)}" alt="Gorsel ${index + 1}">
        </button>
      `)
        .join("");
}
function setActiveImage(index) {
    if (!state.gallery || state.gallery.length < 1)
        return;
    const total = state.gallery.length;
    const nextIndex = ((Number(index) % total) + total) % total;
    state.activeImageIndex = nextIndex;
    elements.galleryMainImage.src = state.gallery[nextIndex] || DEFAULT_IMAGE;
    const thumbButtons = Array.from(elements.galleryThumbs.querySelectorAll("button[data-image-index]"));
    for (const button of thumbButtons) {
        const itemIndex = Number(button.dataset.imageIndex || -1);
        button.classList.toggle("active", itemIndex === nextIndex);
    }
}
function renderInfoCards() {
    const item = state.item || {};
    const basicRows = [
        infoRow("Konum", `${item.city || "-"}`),
        infoRow("Kategori", `${item.product_group || "-"} / ${item.category || "-"}`),
        infoRow("Marka", item.vehicle_brand || "-"),
        infoRow("Model", item.vehicle_model || "-"),
        infoRow("Model Yılı", item.vehicle_year ? String(item.vehicle_year) : "-"),
        infoRow("Model Detayı", item.vehicle_model_detail || "-"),
        infoRow("Şase No", item.vehicle_chassis_no || "-"),
        infoRow("Kilometre", item.vehicle_km !== null && item.vehicle_km !== undefined ? `${item.vehicle_km}` : "-"),
        infoRow("Renk", item.vehicle_color || "-"),
        infoRow("Yakıt Tipi", item.vehicle_fuel_type || "-"),
        infoRow("Şanzıman", item.vehicle_transmission || "-"),
        infoRow("Kasa Tipi", item.vehicle_body_type || "-"),
        infoRow("Motor Hacmi", item.vehicle_engine_volume || "-"),
        infoRow("Motor Gücü", item.vehicle_engine_power || "-"),
        infoRow("Çekiş Türü", item.vehicle_drive_type || "-"),
    ];
    const isMachine = item.product_group === "İş Makineleri";
    if (isMachine) {
        const machineRows = [
            infoRow("Makine Markası", item.machine_brand || "-"),
            infoRow("Makine Modeli", item.machine_model || "-"),
            infoRow("Model Yılı", item.machine_year ? String(item.machine_year) : "-"),
            infoRow("Çalışma Saati", item.machine_hours ? String(item.machine_hours) : "-"),
            infoRow("Makine Tipi", item.machine_type || "-"),
            infoRow("Ağırlık (kg)", item.machine_weight ? String(item.machine_weight) : "-"),
            infoRow("Motor Gücü", item.machine_power || "-"),
        ];
        basicRows.push(...machineRows);
        if (item.machine_attrs_json) {
            try {
                const attrs = typeof item.machine_attrs_json === "string" ? JSON.parse(item.machine_attrs_json) : item.machine_attrs_json;
                for (const [key, val] of Object.entries(attrs)) {
                    if (val)
                        basicRows.push(infoRow(key, String(val)));
                }
            }
            catch (_) { }
        }
    }
    elements.basicInfoGrid.innerHTML = basicRows.join("");
    const auctionRows = [
        infoRow("İhale No", item.lot_no || "-"),
        infoRow("Durum", formatStatus(item.status)),
        infoRow("Başlangıç Tarihi", formatDate(item.starts_at)),
        infoRow("Bitiş Tarihi", formatDate(item.ends_at)),
        infoRow("Başlangıç Bedeli", formatMoney(item.start_price)),
        infoRow("Minimum Artış", formatMoney(item.min_increment)),
        infoRow("Son Teklif", item.current_bid ? formatMoney(item.current_bid) : "-"),
        infoRow("Teklif Sayısı", String(item.bid_count || 0)),
    ];
    elements.auctionInfoGrid.innerHTML = auctionRows.join("");
}
function renderDescription() {
    const text = String(state.item?.description || "").trim();
    elements.descriptionBox.textContent = text || "Açıklama girilmemiş.";
}
function renderVehicleConditionMap() {
    if (!elements.expertiseConditionMap)
        return;
    const map = normalizeVehicleConditionMap(state.item?.vehicle_condition_map || {});
    const layout = normalizeVehicleConditionLayout(state.vehicleConditionLayout || {});
    state.vehicleConditionLayout = layout;
    const scale = normalizeVehicleConditionScale(state.vehicleConditionScale);
    state.vehicleConditionScale = scale;
    const partsMarkup = VEHICLE_CONDITION_PARTS.map((part) => {
        const status = normalizeVehicleConditionStatus(map[part.key]);
        // İşaretlenmeyen parçalar "orijinal" (yeşil) olarak kabul edilir
        const effectiveStatus = status || "ORIGINAL";
        const statusClass = getVehicleConditionStatusClass(effectiveStatus);
        const partClass = `part-${part.key}`;
        const shouldShowCode = true; // Orijinal kodunu da göster (O)
        const code = getVehicleConditionStatusCode(effectiveStatus);
        const pos = VEHICLE_CONDITION_TEXT_POSITIONS[part.key] || [200, 250];
        const path = VEHICLE_CONDITION_PART_PATHS[part.key] || "";
        const offset = layout[part.key] || { x: 0, y: 0 };
        const transform = offset.x !== 0 || offset.y !== 0 ? ` transform="translate(${offset.x * 1280 / 467} ${offset.y * 1120 / 551})"` : "";
        return `
      <g class="conditionSvgPart ${statusClass} ${partClass}" data-part-key="${part.key}"${transform}>
        <path d="${path}" fill-rule="evenodd" clip-rule="evenodd"></path>
        ${shouldShowCode
            ? `<text class="conditionCode ${code.length > 1 ? "is-long" : "is-short"}" x="${Number(pos[0])}" y="${Number(pos[1])}" text-anchor="middle" dominant-baseline="middle" text-rendering="geometricPrecision">${escapeHtml(code)}</text>`
            : ""}
      </g>
    `;
    }).join("");
    const [scaleCenterX, scaleCenterY] = VEHICLE_CONDITION_SCALE_CENTER;
    const scaleTransform = Math.abs(scale - 1) > 0.001
        ? `transform="translate(${scaleCenterX} ${scaleCenterY}) scale(${scale}) translate(${-scaleCenterX} ${-scaleCenterY})"`
        : "";
    elements.expertiseConditionMap.innerHTML = `
    <svg class="conditionSvg" viewBox="30 20 900 1080" role="img" aria-label="Arac kaporta durum haritasi">
      <g class="conditionScaleLayer" ${scaleTransform}>
        <image class="conditionBaseImage" href="/vehicle-condition-base.png" x="0" y="0" width="1280" height="1120" preserveAspectRatio="xMidYMid meet"></image>
        ${partsMarkup}
      </g>
    </svg>
  `;
    renderVehicleExpertiseDetails();
}
function renderVehicleExpertiseDetails() {
    const meta = normalizeVehicleExpertiseMeta(state.item?.vehicle_expertise_meta || {});
    const structure = meta.structure || {};
    const mechanical = meta.mechanical || {};
    const tireStatus = normalizeVehicleExpertiseTireStatus(meta.tires?.general) || "IYI";
    if (elements.expertiseStructureList) {
        elements.expertiseStructureList.innerHTML = VEHICLE_EXPERTISE_STRUCTURE_FIELDS.map((field) => {
            const status = normalizeVehicleExpertiseStructureStatus(structure[field.key]) || "ORIGINAL";
            return renderExpertiseStatusRow(field.label, getVehicleExpertiseStructureStatusLabel(status), status.toLowerCase());
        }).join("");
    }
    if (elements.expertiseMechanicalList) {
        const mechanicalRows = VEHICLE_EXPERTISE_MECHANICAL_FIELDS.map((field) => {
            const status = normalizeVehicleExpertiseMechanicalStatus(mechanical[field.key]) || "NORMAL";
            return renderExpertiseStatusRow(field.label, getVehicleExpertiseMechanicalStatusLabel(status), status.toLowerCase());
        });
        mechanicalRows.push(renderExpertiseStatusRow("Lastiklerin Genel Durumu", getVehicleExpertiseTireStatusLabel(tireStatus), tireStatus.toLowerCase()));
        elements.expertiseMechanicalList.innerHTML = mechanicalRows.join("");
    }
}
function renderExpertiseStatusRow(label, value, statusClass) {
    return `
    <li class="expertiseStatusRow">
      <span class="expertiseStatusLabel">${escapeHtml(label)}</span>
      <span class="expertiseStatusValue ${escapeHtml(statusClass)}">${escapeHtml(value)}</span>
    </li>
  `;
}
function renderDocumentFiles() {
    const target = elements.documentFiles;
    if (!target)
        return;
    const files = state.item?.document_files || [];
    if (files.length < 1) {
        target.innerHTML = '<div class="empty">Kayıt bulunmuyor.</div>';
        return;
    }
    target.innerHTML = files
        .map((file, index) => {
        const name = escapeHtml(file.name || `Dokuman ${index + 1}`);
        const href = escapeHtml(file.dataUrl || "");
        const isImage = String(file.type || "").toLowerCase().startsWith("image/");
        const icon = isImage ? "fa-image" : "fa-file-pdf";
        return `
        <article class="fileCard">
          ${isImage ? `<img src="${href}" alt="${name}">` : ""}
          <div class="fileName">${name}</div>
          <a class="fileLink" href="${href}" target="_blank" rel="noopener noreferrer">
            <i class="fas ${icon}"></i> Dosyayi Ac
          </a>
        </article>
      `;
    })
        .join("");
}
function normalizeVehicleConditionMap(input) {
    const source = parseJsonObject(input);
    const out = {};
    for (const part of VEHICLE_CONDITION_PARTS) {
        const normalizedStatus = normalizeVehicleConditionStatus(source[part.key]);
        if (!normalizedStatus)
            continue;
        out[part.key] = normalizedStatus;
    }
    return out;
}
function createDefaultVehicleConditionLayout() {
    const out = {};
    for (const part of VEHICLE_CONDITION_PARTS) {
        out[part.key] = { x: 0, y: 0 };
    }
    return out;
}
function normalizeVehicleConditionLayoutOffset(input) {
    const value = Number(input);
    if (!Number.isFinite(value))
        return 0;
    const rounded = Math.round(value);
    if (rounded > VEHICLE_CONDITION_LAYOUT_MAX_OFFSET)
        return VEHICLE_CONDITION_LAYOUT_MAX_OFFSET;
    if (rounded < -VEHICLE_CONDITION_LAYOUT_MAX_OFFSET)
        return -VEHICLE_CONDITION_LAYOUT_MAX_OFFSET;
    return rounded;
}
function normalizeVehicleConditionLayout(input) {
    const source = parseJsonObject(input);
    const partsSource = parseJsonObject(source.parts || source.layout || source.offsets || source);
    const out = createDefaultVehicleConditionLayout();
    for (const part of VEHICLE_CONDITION_PARTS) {
        const rawPart = partsSource[part.key];
        let x = 0;
        let y = 0;
        if (Array.isArray(rawPart)) {
            x = normalizeVehicleConditionLayoutOffset(rawPart[0]);
            y = normalizeVehicleConditionLayoutOffset(rawPart[1]);
        }
        else {
            const partSource = parseJsonObject(rawPart);
            x = normalizeVehicleConditionLayoutOffset(partSource.x ?? partSource.dx ?? 0);
            y = normalizeVehicleConditionLayoutOffset(partSource.y ?? partSource.dy ?? 0);
        }
        out[part.key] = { x, y };
    }
    return out;
}
function normalizeVehicleConditionScale(input) {
    const value = Number(input);
    if (!Number.isFinite(value))
        return VEHICLE_CONDITION_SCALE_DEFAULT;
    const rounded = Math.round(value * 100) / 100;
    if (rounded < VEHICLE_CONDITION_SCALE_MIN)
        return VEHICLE_CONDITION_SCALE_MIN;
    if (rounded > VEHICLE_CONDITION_SCALE_MAX)
        return VEHICLE_CONDITION_SCALE_MAX;
    return rounded;
}
function normalizeVehicleConditionStatus(input) {
    const raw = String(input || "").trim();
    if (!raw)
        return null;
    const folded = raw
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    if (folded === "ORIGINAL" || folded === "ORIJINAL")
        return "ORIGINAL";
    if (folded === "LOCAL_PAINTED" || folded === "LOKAL BOYALI" || folded === "LOKALBOYALI")
        return "LOCAL_PAINTED";
    if (folded === "PAINTED" || folded === "BOYALI")
        return "PAINTED";
    if (folded === "CHANGED" || folded === "DEGISEN")
        return "CHANGED";
    return null;
}
function getVehicleConditionStatusLabel(status) {
    if (status === "LOCAL_PAINTED")
        return "Lokal Boyalı";
    if (status === "PAINTED")
        return "Boyalı";
    if (status === "CHANGED")
        return "Değişen";
    return "Orijinal";
}
function getVehicleConditionStatusClass(status) {
    if (status === "LOCAL_PAINTED")
        return "local_painted";
    if (status === "PAINTED")
        return "painted";
    if (status === "CHANGED")
        return "changed";
    return "original";
}
function getVehicleConditionStatusCode(status) {
    if (status === "LOCAL_PAINTED")
        return "LB";
    if (status === "PAINTED")
        return "B";
    if (status === "CHANGED")
        return "D";
    return "O";
}
function normalizeVehicleExpertiseMeta(input) {
    const source = parseJsonObject(input);
    const structureSource = parseJsonObject(source.structure || source.structural || {});
    const mechanicalSource = parseJsonObject(source.mechanical || {});
    const tireSource = parseJsonObject(source.tires || {});
    const structure = {};
    for (const field of VEHICLE_EXPERTISE_STRUCTURE_FIELDS) {
        const candidates = [field.key, ...(Array.isArray(field.legacyKeys) ? field.legacyKeys : [])];
        let rawValue = undefined;
        for (const candidateKey of candidates) {
            const valueFromStructure = structureSource[candidateKey];
            const valueFromRoot = source[candidateKey];
            if (valueFromStructure !== undefined && valueFromStructure !== null && String(valueFromStructure).trim() !== "") {
                rawValue = valueFromStructure;
                break;
            }
            if (valueFromRoot !== undefined && valueFromRoot !== null && String(valueFromRoot).trim() !== "") {
                rawValue = valueFromRoot;
                break;
            }
        }
        const normalized = normalizeVehicleExpertiseStructureStatus(rawValue);
        if (!normalized || normalized === "ORIGINAL")
            continue;
        structure[field.key] = normalized;
    }
    const mechanical = {};
    for (const field of VEHICLE_EXPERTISE_MECHANICAL_FIELDS) {
        const legacyKeys = field.key === "intercooler" ? ["interkol"] : [];
        const candidates = [field.key, ...legacyKeys];
        let rawValue = undefined;
        for (const candidateKey of candidates) {
            const valueFromMechanical = mechanicalSource[candidateKey];
            const valueFromRoot = source[candidateKey];
            if (valueFromMechanical !== undefined && valueFromMechanical !== null && String(valueFromMechanical).trim() !== "") {
                rawValue = valueFromMechanical;
                break;
            }
            if (valueFromRoot !== undefined && valueFromRoot !== null && String(valueFromRoot).trim() !== "") {
                rawValue = valueFromRoot;
                break;
            }
        }
        const normalized = normalizeVehicleExpertiseMechanicalStatus(rawValue);
        if (!normalized || normalized === "NORMAL")
            continue;
        mechanical[field.key] = normalized;
    }
    const tireRaw = tireSource.general || tireSource.lastik_genel_durum || source.lastik_genel_durum || source.tireGeneral || source.lastikDurum;
    const tireStatus = normalizeVehicleExpertiseTireStatus(tireRaw);
    const out = {};
    if (Object.keys(structure).length > 0)
        out.structure = structure;
    if (Object.keys(mechanical).length > 0)
        out.mechanical = mechanical;
    if (tireStatus && tireStatus !== "IYI")
        out.tires = { general: tireStatus };
    return out;
}
function normalizeVehicleExpertiseStructureStatus(input) {
    const raw = String(input || "").trim();
    if (!raw)
        return null;
    const folded = raw
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    if (folded === "ORIGINAL" || folded === "ORIJINAL")
        return "ORIGINAL";
    if (folded === "ISLEMLI" || folded === "ISLEM GORMUS" || folded === "DUZELTILMIS" || folded === "DUZELTME")
        return "ISLEMLI";
    if (folded === "DEGISMIS" || folded === "DEGISEN" || folded === "CHANGED")
        return "DEGISMIS";
    return null;
}
function normalizeVehicleExpertiseMechanicalStatus(input) {
    const raw = String(input || "").trim();
    if (!raw)
        return null;
    const folded = raw
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    if (folded === "NORMAL" || folded === "IYI" || folded === "SORUNSUZ" || folded === "YOK")
        return "NORMAL";
    if (folded === "BAKIM_GEREKLI" || folded === "KONTROL_GEREKLI" || folded === "BAKIM" || folded === "KONTROL")
        return "BAKIM_GEREKLI";
    if (folded === "ONARIM_GEREKLI" || folded === "ONARIM" || folded === "ARIZALI" || folded === "KACAK VAR")
        return "ONARIM_GEREKLI";
    return null;
}
function normalizeVehicleExpertiseTireStatus(input) {
    const raw = String(input || "").trim();
    if (!raw)
        return null;
    const folded = raw
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    if (folded === "IYI" || folded === "GOOD")
        return "IYI";
    if (folded === "ORTA" || folded === "MEDIUM")
        return "ORTA";
    if (folded === "ZAYIF" || folded === "KOTU" || folded === "DUSUK")
        return "ZAYIF";
    if (folded === "DEGISTIRILMELI" || folded === "DEGISIM GEREKLI" || folded === "CHANGE_REQUIRED")
        return "DEGISTIRILMELI";
    return null;
}
function getVehicleExpertiseStructureStatusLabel(status) {
    if (status === "ISLEMLI")
        return "İşlemli";
    if (status === "DEGISMIS")
        return "Değişmiş";
    return "Orijinal";
}
function getVehicleExpertiseMechanicalStatusLabel(status) {
    if (status === "BAKIM_GEREKLI")
        return "Bakım Gerekli";
    if (status === "ONARIM_GEREKLI")
        return "Onarım Gerekli";
    return "Sorunsuz";
}
function getVehicleExpertiseTireStatusLabel(status) {
    if (status === "ORTA")
        return "Orta";
    if (status === "ZAYIF")
        return "Zayıf";
    if (status === "DEGISTIRILMELI")
        return "Değiştirilmeli";
    return "İyi";
}
function normalizeGallery(rawInput, fallbackImage) {
    let values = [];
    if (Array.isArray(rawInput)) {
        values = rawInput;
    }
    else if (typeof rawInput === "string") {
        const text = String(rawInput || "").trim();
        if (text.startsWith("[")) {
            try {
                const parsed = JSON.parse(text);
                values = Array.isArray(parsed) ? parsed : [];
            }
            catch {
                values = [];
            }
        }
        else if (text) {
            values = [text];
        }
    }
    const out = values
        .map((value) => String(value || "").trim())
        .filter((value) => value.startsWith("data:image/") || /^https?:\/\//i.test(value))
        .slice(0, 20);
    const fallback = String(fallbackImage || "").trim();
    if (out.length < 1 && fallback)
        out.push(fallback);
    if (out.length < 1)
        out.push(DEFAULT_IMAGE);
    return out;
}
function normalizeFiles(rawInput) {
    let values = [];
    if (Array.isArray(rawInput)) {
        values = rawInput;
    }
    else if (typeof rawInput === "string") {
        const text = String(rawInput || "").trim();
        if (text.startsWith("[")) {
            try {
                const parsed = JSON.parse(text);
                values = Array.isArray(parsed) ? parsed : [];
            }
            catch {
                values = [];
            }
        }
    }
    return values
        .map((row) => {
        const item = row && typeof row === "object" ? row : {};
        const dataUrl = String(item.dataUrl || item.url || "").trim();
        if (!dataUrl)
            return null;
        return {
            name: String(item.name || "Dosya").slice(0, 140),
            type: String(item.type || (dataUrl.startsWith("data:application/pdf") ? "application/pdf" : "image/jpeg")).toLowerCase(),
            dataUrl,
        };
    })
        .filter(Boolean);
}
function parseJsonObject(rawInput) {
    if (rawInput && typeof rawInput === "object" && !Array.isArray(rawInput))
        return rawInput;
    if (typeof rawInput !== "string")
        return {};
    const text = String(rawInput || "").trim();
    if (!text || !text.startsWith("{"))
        return {};
    try {
        const parsed = JSON.parse(text);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed))
            return parsed;
    }
    catch {
        return {};
    }
    return {};
}
function splitEquipment(text) {
    const raw = String(text || "").trim();
    if (!raw)
        return [];
    return raw
        .split(/\n|,|;/g)
        .map((line) => String(line || "").trim())
        .filter(Boolean)
        .slice(0, 60);
}
function resolveLotNoFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = String(params.get("lotNo") || "").trim();
    if (fromQuery)
        return fromQuery.toUpperCase();
    const pathMatch = window.location.pathname.match(/^\/ilan\/([^/]+)\/?$/i);
    if (pathMatch) {
        return decodeURIComponent(String(pathMatch[1] || "")).trim().toUpperCase();
    }
    return "";
}
function infoRow(label, value) {
    return `<div class="infoCard"><small>${escapeHtml(label)}</small><strong>${escapeHtml(value || "-")}</strong></div>`;
}
function showPageError(message) {
    elements.auctionTitle.textContent = "İhale Detayı";
    elements.auctionMeta.textContent = "Kayıt yüklenemedi.";
    elements.descriptionBox.innerHTML = `<div class="empty">${escapeHtml(message || "Bir hata oluştu.")}</div>`;
    elements.basicInfoGrid.innerHTML = "";
    elements.auctionInfoGrid.innerHTML = "";
    if (elements.expertiseConditionMap)
        elements.expertiseConditionMap.innerHTML = "";
    if (elements.expertiseStructureList)
        elements.expertiseStructureList.innerHTML = "";
    if (elements.expertiseMechanicalList)
        elements.expertiseMechanicalList.innerHTML = "";
    if (elements.expertiseTireList)
        elements.expertiseTireList.innerHTML = "";
    elements.documentFiles.innerHTML = '<div class="empty">Kayıt bulunmuyor.</div>';
    elements.galleryMainImage.src = DEFAULT_IMAGE;
    elements.galleryThumbs.innerHTML = "";
}
function renderLockedPage() {
    const isGuest = state.accessDeniedMessage?.includes("giriş yapmalısınız");
    const overlayTitle = isGuest ? "Üyelik Gerekli" : "Premium üyelik gerekli";
    const overlayMeta = "Bu içerik kısıtlanmıştır.";
    const lockedTitle = isGuest
        ? "İlan detaylarını görmek için giriş yapmalısınız."
        : "İhale detaylarını görmek için premium üyelik gerekli";
    const lockedDesc = isGuest
        ? "İlan detaylarını, ekspertiz raporunu, galeri görsellerini ve tüm belgeleri görüntülemek için giriş yapmalısınız."
        : "İlan detaylarını, ekspertiz raporunu, galeri görsellerini ve tüm belgeleri görüntülemek için premium üyelik gereklidir.";
    const buttonHtml = isGuest
        ? '<a href="/" class="lockedSignupBtn">Giriş Yap / Kayıt Ol</a>'
        : '<a href="/paketler.html" class="lockedSignupBtn">Premium üye ol</a>';
    elements.auctionTitle.textContent = isGuest ? "Üyelik Gerekli" : "Premium üyelik gerekli";
    elements.auctionMeta.textContent = "Bu içerik kısıtlanmıştır.";
    elements.galleryMainImage.src = DEFAULT_IMAGE;
    elements.galleryThumbs.innerHTML = "";
    const lockedContent = `
    <div class="lockedPage">
      <div class="lockedIcon"><i class="fas fa-lock"></i></div>
      <h2>${escapeHtml(lockedTitle)}</h2>
      <p>${escapeHtml(lockedDesc)}</p>
      ${buttonHtml}
    </div>
  `;
    elements.basicInfoGrid.innerHTML = lockedContent;
    elements.auctionInfoGrid.innerHTML = lockedContent;
    elements.descriptionBox.innerHTML = lockedContent;
    if (elements.expertiseConditionMap)
        elements.expertiseConditionMap.innerHTML = lockedContent;
    if (elements.expertiseStructureList)
        elements.expertiseStructureList.innerHTML = "";
    if (elements.expertiseMechanicalList)
        elements.expertiseMechanicalList.innerHTML = "";
    if (elements.expertiseTireList)
        elements.expertiseTireList.innerHTML = "";
    elements.documentFiles.innerHTML = lockedContent;
    const galleryWrapper = elements.galleryMainImage.closest(".galleryMain") || elements.galleryMainImage.parentElement;
    const overlayEl = galleryWrapper?.querySelector(".galleryLockOverlay");
    if (overlayEl) {
        overlayEl.querySelector("h3").textContent = overlayTitle;
        overlayEl.querySelector("p").textContent = overlayMeta;
        overlayEl.classList.remove("hide");
    }
}
function formatDate(value) {
    if (!value)
        return "-";
    const date = new Date(value);
    if (Number.isNaN(date.getTime()))
        return "-";
    return new Intl.DateTimeFormat("tr-TR", { dateStyle: "short", timeStyle: "short" }).format(date);
}
function formatMoney(value) {
    return new Intl.NumberFormat("tr-TR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(Number(value || 0));
}
function formatStatus(status) {
    const value = String(status || "").toUpperCase();
    if (value === "ACTIVE")
        return "Yayında";
    if (value === "PASSIVE")
        return "Pasif";
    if (value === "ENDED")
        return "Sonlandırıldı";
    return value || "-";
}
function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}
async function apiFetch(path, options = {}) {
    const method = options.method || "GET";
    const body = options.body ?? null;
    const init = {
        method,
        credentials: "same-origin",
        headers: {},
    };
    if (body !== null) {
        init.headers["content-type"] = "application/json";
        init.body = JSON.stringify(body);
    }
    const response = await fetch(`${API_BASE}${path}`, init);
    let data = {};
    try {
        data = await response.json();
    }
    catch {
        data = {};
    }
    if (!response.ok || data.ok === false) {
        throw new Error(data.error || `Istek basarisiz (${response.status})`);
    }
    return data;
}
