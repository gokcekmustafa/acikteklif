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
    kaput: "M 405.5,232 C 414,225 420,223 429,221.5 C 450,218.8 495,218.5 521,221 C 533,222.2 538,226.5 544,232 C 559,242 573,253 581,267 C 588,279 590,291 591.3,300 C 591.8,315 591.8,338 591.3,349 C 590.6,355.5 583,362.4 576.8,369.4 C 571,360 557,354.2 541,350.2 C 523,345.1 498,342.6 475,343.7 C 449,343.2 426,345 408,350.6 C 391,355 376,360.5 370.6,370 C 365,364 357.4,357.4 355.4,351 C 354,340 354.1,313 355.1,300 C 356.8,285 361,271 368.7,261.2 C 379,248 393,239 405.5,232 Z",
    sol_on_camurluk: "M 150.5 239.5 C 146.5 246 141.5 254 137 261.5 C 154 277 158.2 296 155.9 311 C 152 339 132 356.4 106 360.8 C 99 362 91 362.2 84 362.3 L 84 381.5 C 108 376 136 375 155 377.3 C 164 378.3 171 381 176.2 384 C 176.3 375 180.5 366.8 185.2 362 C 181.4 346 177 326 174.6 306 C 173.6 291 173.4 275 170.8 265 C 168.8 257.6 164.1 252 161.2 248.1 C 157.2 245.6 153.8 242.8 150.5 239.5 Z",
    sag_on_camurluk: "M 795.5 239.5 C 799.5 246 804.5 254 809 261.5 C 792 277 787.8 296 790.1 311 C 794 339 814 356.4 840 360.8 C 847 362 855 362.2 862 362.3 L 862 381.5 C 838 376 810 375 791 377.3 C 782 378.3 775 381 769.8 384 C 769.7 375 765.5 366.8 760.8 362 C 764.6 346 769 326 771.4 306 C 772.4 291 772.6 275 775.2 265 C 777.2 257.6 781.9 252 784.8 248.1 C 788.8 245.6 792.2 242.8 795.5 239.5 Z",
    sol_on_kapi: "M 176 384 C 165.5 378.4 151.6 376 135 376.6 C 117 376.9 100.4 378.5 84.3 382 L 84.3 532 C 106.5 530.8 130.5 531 147.3 531.3 C 161.6 531.8 173.8 536 181.4 540.8 L 179.2 436 C 173.2 434.3 171.5 429 171.5 418 C 171.5 408 172.9 403.2 175.8 400.4 Z",
    sag_on_kapi: "M 770 384 C 780.5 378.4 794.4 376 811 376.6 C 829 376.9 845.6 378.5 861.7 382 L 861.7 532 C 839.5 530.8 815.5 531 798.7 531.3 C 784.4 531.8 772.2 536 764.6 540.8 L 766.8 436 C 772.8 434.3 774.5 429 774.5 418 C 774.5 408 773.1 403.2 770.2 400.4 Z",
    tavan: "M 388.1 453.4 C 411.5 445.3 444.3 443.7 475.1 443.7 C 507.5 443.5 537.8 446.3 560.5 453.6 C 553.5 482.6 548.3 521.7 547.4 559.9 C 546 604.2 548 651.4 552.4 686.3 C 530.1 693.1 500.7 696.3 475.1 696.4 C 447 696.4 419 693.7 397.4 686.4 C 401.2 650.7 403.7 603.4 401.9 559.7 C 400.3 520 395.3 480.4 388.1 453.4 Z",
    sol_arka_kapi: "M 181.4 542 C 171 535.2 157.9 532.2 146.4 532.1 C 124.3 531.5 104.4 531.4 84.4 533 L 84.4 638.8 C 85.2 646.1 95.8 647.7 108 650.4 C 130.8 655.7 146.5 667.5 163 679.6 C 171 685.1 175.6 681.7 182 678.8 L 182 613 Z",
    sag_arka_kapi: "M 764.6 542 C 775 535.2 788.1 532.2 799.6 532.1 C 821.7 531.5 841.6 531.4 861.6 533 L 861.6 638.8 C 860.8 646.1 850.2 647.7 838 650.4 C 815.2 655.7 799.5 667.5 783 679.6 C 775 685.1 770.4 681.7 764 678.8 L 764 613 Z",
    sol_arka_camurluk: "M 182.3 680 C 174.7 684.5 169.5 685.4 162.3 680.5 C 142.5 666.2 124.9 654.1 107 650.7 C 96.2 648.6 87 646.7 84.3 640 L 84.3 656.7 C 110.1 653.5 132.2 664.1 143.9 682.6 C 155.4 700.8 156.4 723.9 145.9 743.9 C 141.9 751.5 136.8 756.1 131 760.6 C 135.6 775.8 140.6 791.2 158.1 799.6 C 161.1 790.3 165.9 779.9 172.8 774.1 C 176.9 773.4 179.9 781.7 181.2 792.7 L 183.9 816 C 189.1 803.7 193.2 785.2 197.7 769 C 201.9 752.8 206.4 738.3 212.2 726 C 202.9 729.9 195.5 725 190.4 710.6 C 186.2 699.7 183.5 688.5 182.3 680 Z",
    sag_arka_camurluk: "M 763.7 680 C 771.3 684.5 776.5 685.4 783.7 680.5 C 803.5 666.2 821.1 654.1 839 650.7 C 849.8 648.6 859 646.7 861.7 640 L 861.7 656.7 C 835.9 653.5 813.8 664.1 802.1 682.6 C 790.6 700.8 789.6 723.9 800.1 743.9 C 804.1 751.5 809.2 756.1 815 760.6 C 810.4 775.8 805.4 791.2 787.9 799.6 C 784.9 790.3 780.1 779.9 773.2 774.1 C 769.1 773.4 766.1 781.7 764.8 792.7 L 762.1 816 C 756.9 803.7 752.8 785.2 748.3 769 C 744.1 752.8 739.6 738.3 733.8 726 C 743.1 729.9 750.5 725 755.6 710.6 C 759.8 699.7 762.5 688.5 763.7 680 Z",
    bagaj: "M 387.9 776.3 C 410.2 785.2 441.7 790.6 474.6 790.6 C 506.8 790.6 540.5 785.8 560.6 776.7 C 564.6 783.5 564 794.8 563.8 808.5 C 562.2 822.2 551.4 831.1 535.9 836.2 C 518.3 842 493.9 844.3 474.6 844.1 C 450.9 844 425.1 841 409.6 835.2 C 394.3 829.8 385.2 820.9 384.6 807.1 C 384 795.2 384.4 783.6 387.9 776.3 Z",
    arka_tampon: "M 350.8 963.6 C 355.7 967.5 359.4 968.8 365.7 969 L 389.8 969 C 392.5 977.3 395.3 984.5 404.7 987.2 C 420 991.1 449 991 474.4 991 C 500 991 533.4 990.9 544.6 987.1 C 551.5 985 554.3 977.7 557 969 L 584.2 969 C 590.8 969 594.1 965.3 596.2 961.8 C 599.1 970.6 600 978.5 599.2 990 C 598.7 1007.9 596.2 1027 591.3 1038.3 C 589.2 1043 581.5 1041.6 570.4 1038.4 C 558 1035.7 550.6 1036.9 539 1037 L 410 1037 C 399 1037 389 1035.6 378.3 1038.5 C 369.9 1041 361 1043.3 358.1 1038.6 C 351.9 1028.7 349.1 1006.4 349.1 986.7 C 348.8 977 349.1 968.3 350.8 963.6 Z M 366.5 1019.5 C 368.5 1015.9 375 1015.5 383 1015.5 L 399.8 1015 C 396.7 1019.8 393 1021.3 386.9 1021.3 L 365.4 1021.6 Z M 548.6 1015 L 567.5 1015.6 C 577.4 1015.7 580 1018 581.8 1021.7 L 562.1 1021.3 C 555.1 1021.2 551.6 1019.1 548.6 1015 Z M 380.7 1036.4 C 388 1028.5 398.5 1024.5 411 1024.5 L 540.2 1024.5 C 554 1024.5 563.5 1030 570.2 1036.4 Z",
};
const VEHICLE_CONDITION_TEXT_POSITIONS = {
    on_tampon: [375, 137.5],
    kaput: [475, 293.5],
    sol_on_camurluk: [164, 302.5],
    sag_on_camurluk: [782, 302.5],
    sol_on_kapi: [133, 460.5],
    sag_on_kapi: [813, 460.5],
    tavan: [475, 546.5],
    sol_arka_kapi: [135, 603.5],
    sag_arka_kapi: [811, 603.5],
    sol_arka_camurluk: [170, 746.5],
    sag_arka_camurluk: [776, 746.5],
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
