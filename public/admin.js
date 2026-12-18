"use strict";
const API_BASE = "";
const ROLE_MEMBER = "member";
const ROLE_MANAGER = "manager";
const ROLE_ADMIN = "admin";
const MAX_AUCTION_IMAGE_DIMENSION = 1600;
const MAX_AUCTION_IMAGE_BYTES = 300 * 1024;
const MAX_AUCTION_IMAGE_COUNT = 20;
const MAX_AUCTION_FILE_BYTES = 2 * 1024 * 1024;
const MAX_AUCTION_FILE_COUNT = 15;
const MAX_AUCTION_GALLERY_TOTAL_BYTES = 2_400_000;
const MAX_AUCTION_REPORT_TOTAL_BYTES = 3_200_000;
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/jpg"]);
const ALLOWED_REPORT_FILE_TYPES = new Set([
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/jpg",
]);
const VEHICLE_CONDITION_STATUS_KEYS = ["ORIGINAL", "LOCAL_PAINTED", "PAINTED", "CHANGED"];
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
const VEHICLE_CONDITION_LAYOUT_MAX_STEP = 20;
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
const VEHICLE_EXPERTISE_STRUCTURE_DEFAULT_STATUS = "ORIGINAL";
const VEHICLE_EXPERTISE_MECHANICAL_DEFAULT_STATUS = "NORMAL";
const VEHICLE_EXPERTISE_TIRE_DEFAULT_STATUS = "IYI";
const VEHICLE_BRAND_MODEL_CATALOG = {
    "Alfa Romeo": ["159", "Giulia", "Giulietta", "Stelvio", "Tonale"],
    Audi: ["A1", "A3", "A4", "A5", "A6", "A7", "A8", "Q2", "Q3", "Q5", "Q7", "Q8", "E-Tron"],
    BMW: ["1 Serisi", "2 Serisi", "3 Serisi", "4 Serisi", "5 Serisi", "7 Serisi", "X1", "X2", "X3", "X4", "X5", "X6", "I4", "IX"],
    BYD: ["Atto 3", "Dolphin", "Han", "Seal", "Seal U"],
    Chery: ["Omoda 5", "Tiggo 7 Pro", "Tiggo 8 Pro"],
    Citroen: ["Berlingo", "C3", "C4", "C4 X", "C5 Aircross", "C-Elysee", "Jumpy"],
    Cupra: ["Ateca", "Born", "Formentor", "Leon"],
    Dacia: ["Duster", "Jogger", "Lodgy", "Logan", "Sandero", "Spring"],
    DS: ["DS 4", "DS 7", "DS 9"],
    Fiat: ["500", "500e", "Doblo", "Egea", "Fiorino", "Linea", "Panda", "Punto"],
    Ford: ["B-Max", "C-Max", "Courier", "EcoSport", "Fiesta", "Focus", "Fusion", "Kuga", "Mondeo", "Mustang", "Puma", "Ranger", "S-Max", "Tourneo", "Transit"],
    Honda: ["Accord", "Civic", "City", "CR-V", "HR-V", "Jazz"],
    Hyundai: ["Accent", "Accent Blue", "Bayon", "Elantra", "Getz", "I10", "I20", "I30", "Ioniq", "Kona", "Santa Fe", "Staria", "Tucson"],
    Isuzu: ["D-Max"],
    Jaguar: ["E-Pace", "F-Pace", "I-Pace", "XE", "XF"],
    Jeep: ["Avenger", "Cherokee", "Compass", "Renegade", "Wrangler"],
    Kia: ["Ceed", "Cerato", "EV6", "Niro", "Picanto", "Rio", "Sorento", "Sportage", "Stonic"],
    "Land Rover": ["Defender", "Discovery", "Discovery Sport", "Range Rover", "Range Rover Evoque", "Range Rover Sport", "Velar"],
    Lexus: ["ES", "IS", "NX", "RX", "UX"],
    Maserati: ["Ghibli", "Grecale", "Levante", "Quattroporte"],
    Mazda: ["2", "3", "6", "CX-3", "CX-30", "CX-5", "CX-60", "MX-5"],
    "Mercedes-Benz": ["A Serisi", "B Serisi", "C Serisi", "CLA", "CLS", "E Serisi", "G Serisi", "GLA", "GLB", "GLC", "GLE", "GLS", "S Serisi", "Vito"],
    MG: ["HS", "MG4", "Marvel R", "ZS", "ZS EV"],
    Mini: ["Clubman", "Countryman", "Cooper", "Cooper S"],
    Mitsubishi: ["ASX", "Colt", "Eclipse Cross", "L200", "L300", "Outlander", "Pajero"],
    Nissan: ["Juke", "Leaf", "Micra", "Navara", "Note", "Qashqai", "X-Trail"],
    Opel: ["Astra", "Combo", "Corsa", "Crossland", "Frontera", "Grandland", "Insignia", "Mokka", "Vivaro", "Zafira"],
    Peugeot: ["2008", "3008", "301", "308", "408", "5008", "508", "Partner", "Rifter"],
    Porsche: ["911", "Cayenne", "Macan", "Panamera", "Taycan"],
    Renault: ["Captur", "Clio", "Fluence", "Kadjar", "Kangoo", "Koleos", "Laguna", "Megane", "Scenic", "Symbol", "Talisman", "Toros", "Trafic", "Twingo", "Zoe"],
    Seat: ["Arona", "Ateca", "Ibiza", "Leon", "Tarraco", "Toledo"],
    Skoda: ["Fabia", "Kamiq", "Karoq", "Kodiaq", "Octavia", "Rapid", "Scala", "Superb", "Yeti"],
    Smart: ["Forfour", "Fortwo"],
    Subaru: ["Forester", "Impreza", "Legacy", "Outback", "XV"],
    Suzuki: ["Baleno", "Grand Vitara", "Ignis", "Jimny", "S-Cross", "Swift", "Vitara"],
    Tesla: ["Model 3", "Model S", "Model X", "Model Y"],
    Tofas: ["Dogan", "Kartal", "Murat", "Sahin", "Serce"],
    Togg: ["T10F", "T10X"],
    Toyota: ["Auris", "Avensis", "C-HR", "Camry", "Corolla", "Corolla Cross", "Hilux", "Prius", "RAV4", "Yaris", "Yaris Cross"],
    Volkswagen: ["Amarok", "Arteon", "Caddy", "Caravelle", "Golf", "ID.3", "ID.4", "Jetta", "Passat", "Polo", "T-Cross", "T-Roc", "Tiguan", "Touareg", "Transporter"],
    Volvo: ["C40", "S60", "S90", "V40", "V60", "XC40", "XC60", "XC90"],
};
const defaultPermissionDefs = [
    { key: "admin.panel.access", label: "Yönetim paneline erişebilir" },
    { key: "bids.place", label: "Teklif verebilir" },
    { key: "users.view", label: "Kullanicilari goruntuleyebilir" },
    { key: "users.block", label: "Kullaniciyi pasife alabilir" },
    { key: "users.permissions", label: "Rol/yetki duzenleyebilir" },
    { key: "users.sessions.revoke", label: "Oturum sonlandirabilir" },
    { key: "catalog.manage", label: "Ürün grubu ve kategorileri yönetebilir" },
    { key: "audit.view", label: "Denetim kayıtlarını görüntüleyebilir" },
    { key: "auctions.delete", label: "İhale silebilir" },
    { key: "auctions.create", label: "Ihale olusturabilir" },
    { key: "auctions.edit", label: "Ihale duzenleyebilir" },
    { key: "auctions.close", label: "Ihale kapatabilir" },
    { key: "reports.view", label: "Raporlari goruntuleyebilir" },
    { key: "data.export", label: "Veri disa aktarabilir" },
    { key: "settings.manage", label: "Sistem ayari yonetebilir" },
];
const state = {
    activeTab: "users",
    currentUser: null,
    users: [],
    selectedUserId: "",
    userDetailOpen: false,
    groups: [],
    categories: [],
    auctions: [],
    auctionImageDataUrls: [],
    auctionExpertiseFiles: [],
    auctionDocumentFiles: [],
    auctionVehicleConditionMap: {},
    auctionVehicleConditionSelectedStatus: null,
    auctionVehicleConditionLayout: createDefaultVehicleConditionLayout(),
    auctionVehicleConditionScale: VEHICLE_CONDITION_SCALE_DEFAULT,
    auctionVehicleConditionSelectedPart: VEHICLE_CONDITION_PARTS[0]?.key || "",
    auctionVehicleConditionPartPicked: false,
    auctionVehicleConditionStep: 2,
    auctionVehicleConditionLayoutSaveTimer: null,
    auctionVehicleConditionLayoutSaving: false,
    permissionDefs: defaultPermissionDefs,
    filterOrdering: {
        order: {
            productGroups: [],
            categories: [],
            cities: [],
            districts: [],
            neighborhoods: [],
        },
        options: {
            productGroups: [],
            categories: [],
            cities: [],
            districts: [],
            neighborhoods: [],
            districtsByCity: {},
        },
    },
    query: "",
    catalogQuery: "",
    auctionQuery: "",
    auctionBidHistory: null,
};
const AUCTION_REQUIRED_FIELD_KEYS = [
    "lotNo",
    "title",
    "groupId",
    "categoryId",
    "startsAt",
    "endsAt",
    "startPrice",
    "minIncrement",
];
const elements = {
    refreshBtn: byId("refreshBtn"),
    searchInput: byId("searchInput"),
    sessionBox: byId("sessionBox"),
    tabs: byId("tabs"),
    panelUsers: byId("panelUsers"),
    panelCatalog: byId("panelCatalog"),
    panelAuctions: byId("panelAuctions"),
    panelReports: byId("panelReports"),
    panelContent: byId("panelContent"),
    panelMembershipPlans: byId("panelMembershipPlans"),
    panelSettings: byId("panelSettings"),
    panelLogs: byId("panelLogs"),
    catalogSearchInput: byId("catalogSearchInput"),
    auctionSearchInput: byId("auctionSearchInput"),
    auctionFormCard: byId("auctionFormCard"),
    auctionModal: byId("auctionModal"),
    auctionBidsModal: byId("auctionBidsModal"),
    auctionBidsCloseBtn: byId("auctionBidsCloseBtn"),
    auctionBidsTitle: byId("auctionBidsTitle"),
    auctionBidsSummary: byId("auctionBidsSummary"),
    auctionBidsRows: byId("auctionBidsRows"),
    auctionListCard: byId("auctionListCard"),
    auctionFormCloseBtn: byId("auctionFormCloseBtn"),
    openAuctionFormBtn: byId("openAuctionFormBtn"),
    userList: byId("userList"),
    userDetail: byId("userDetail"),
    statTotalUsers: byId("statTotalUsers"),
    statManagers: byId("statManagers"),
    statDisabledUsers: byId("statDisabledUsers"),
    statPendingUsers: byId("statPendingUsers"),
    statGroups: byId("statGroups"),
    statCategories: byId("statCategories"),
    statAuctions: byId("statAuctions"),
    groupForm: byId("groupForm"),
    groupNameInput: byId("groupNameInput"),
    groupRows: byId("groupRows"),
    categoryForm: byId("categoryForm"),
    categoryGroupSelect: byId("categoryGroupSelect"),
    categoryNameInput: byId("categoryNameInput"),
    categoryRows: byId("categoryRows"),
    auctionForm: byId("auctionForm"),
    auctionIdInput: byId("auctionIdInput"),
    auctionLotNoInput: byId("auctionLotNoInput"),
    auctionTitleInput: byId("auctionTitleInput"),
    auctionGroupSelect: byId("auctionGroupSelect"),
    auctionCategorySelect: byId("auctionCategorySelect"),
    auctionStartPriceInput: byId("auctionStartPriceInput"),
    auctionMinIncrementInput: byId("auctionMinIncrementInput"),
    auctionStatusInput: byId("auctionStatusInput"),
    auctionStartsAtInput: byId("auctionStartsAtInput"),
    auctionEndsAtInput: byId("auctionEndsAtInput"),
    auctionImageDropzone: byId("auctionImageDropzone"),
    auctionImageFileInput: byId("auctionImageFileInput"),
    auctionImagePickBtn: byId("auctionImagePickBtn"),
    auctionImageClearBtn: byId("auctionImageClearBtn"),
    auctionImageMeta: byId("auctionImageMeta"),
    auctionImageGallery: byId("auctionImageGallery"),
    auctionExtraEquipmentInput: byId("auctionExtraEquipmentInput"),
    auctionExpertiseDropzone: byId("auctionExpertiseDropzone"),
    auctionExpertiseFileInput: byId("auctionExpertiseFileInput"),
    auctionExpertisePickBtn: byId("auctionExpertisePickBtn"),
    auctionExpertiseClearBtn: byId("auctionExpertiseClearBtn"),
    auctionExpertiseMeta: byId("auctionExpertiseMeta"),
    auctionExpertiseList: byId("auctionExpertiseList"),
    auctionDocumentDropzone: byId("auctionDocumentDropzone"),
    auctionDocumentFileInput: byId("auctionDocumentFileInput"),
    auctionDocumentPickBtn: byId("auctionDocumentPickBtn"),
    auctionDocumentClearBtn: byId("auctionDocumentClearBtn"),
    auctionDocumentMeta: byId("auctionDocumentMeta"),
    auctionDocumentList: byId("auctionDocumentList"),
    auctionVehicleSection: byId("auctionVehicleSection"),
    auctionMachineSection: byId("auctionMachineSection"),
    auctionMachineBrandInput: byId("auctionMachineBrandInput"),
    auctionMachineModelInput: byId("auctionMachineModelInput"),
    auctionMachineYearInput: byId("auctionMachineYearInput"),
    auctionMachineHoursInput: byId("auctionMachineHoursInput"),
    auctionMachineTypeInput: byId("auctionMachineTypeInput"),
    auctionMachineWeightInput: byId("auctionMachineWeightInput"),
    auctionMachinePowerInput: byId("auctionMachinePowerInput"),
    auctionMachineExtraFields: byId("auctionMachineExtraFields"),
    auctionCityInput: byId("auctionCityInput"),
    auctionDistrictInput: byId("auctionDistrictInput"),
    auctionNeighborhoodInput: byId("auctionNeighborhoodInput"),
    auctionDescriptionInput: byId("auctionDescriptionInput"),
    auctionVehicleBrandInput: byId("auctionVehicleBrandInput"),
    auctionVehicleModelInput: byId("auctionVehicleModelInput"),
    auctionVehicleModelDetailInput: byId("auctionVehicleModelDetailInput"),
    auctionVehicleYearInput: byId("auctionVehicleYearInput"),
    auctionVehicleKmInput: byId("auctionVehicleKmInput"),
    auctionVehicleFuelTypeInput: byId("auctionVehicleFuelTypeInput"),
    auctionVehicleTransmissionInput: byId("auctionVehicleTransmissionInput"),
    auctionVehicleBodyTypeInput: byId("auctionVehicleBodyTypeInput"),
    auctionVehicleColorInput: byId("auctionVehicleColorInput"),
    auctionVehicleChassisNoInput: byId("auctionVehicleChassisNoInput"),
    auctionVehicleEngineVolumeInput: byId("auctionVehicleEngineVolumeInput"),
    auctionVehicleEnginePowerInput: byId("auctionVehicleEnginePowerInput"),
    auctionVehicleDriveTypeInput: byId("auctionVehicleDriveTypeInput"),
    auctionVehicleConditionToolbar: byId("auctionVehicleConditionToolbar"),
    auctionVehicleConditionResetBtn: byId("auctionVehicleConditionResetBtn"),
    auctionVehicleConditionMap: byId("auctionVehicleConditionMap"),
    auctionVehicleConditionPartSelect: byId("auctionVehicleConditionPartSelect"),
    auctionVehicleConditionStepInput: byId("auctionVehicleConditionStepInput"),
    auctionVehicleConditionOffsetXInput: byId("auctionVehicleConditionOffsetXInput"),
    auctionVehicleConditionOffsetYInput: byId("auctionVehicleConditionOffsetYInput"),
    auctionVehicleConditionScaleInput: byId("auctionVehicleConditionScaleInput"),
    auctionVehicleConditionScaleDownBtn: byId("auctionVehicleConditionScaleDownBtn"),
    auctionVehicleConditionScaleUpBtn: byId("auctionVehicleConditionScaleUpBtn"),
    auctionVehicleConditionScaleResetBtn: byId("auctionVehicleConditionScaleResetBtn"),
    auctionVehicleConditionMoveUpBtn: byId("auctionVehicleConditionMoveUpBtn"),
    auctionVehicleConditionMoveLeftBtn: byId("auctionVehicleConditionMoveLeftBtn"),
    auctionVehicleConditionMoveRightBtn: byId("auctionVehicleConditionMoveRightBtn"),
    auctionVehicleConditionMoveDownBtn: byId("auctionVehicleConditionMoveDownBtn"),
    auctionVehicleConditionResetPartBtn: byId("auctionVehicleConditionResetPartBtn"),
    auctionVehicleConditionResetLayoutBtn: byId("auctionVehicleConditionResetLayoutBtn"),
    auctionVehicleConditionSaveLayoutBtn: byId("auctionVehicleConditionSaveLayoutBtn"),
    expertiseStructureSagPodyeInput: byId("expertiseStructureSagPodyeInput"),
    expertiseStructureSolPodyeInput: byId("expertiseStructureSolPodyeInput"),
    expertiseStructureSagKilicSaciInput: byId("expertiseStructureSagKilicSaciInput"),
    expertiseStructureSolKilicSaciInput: byId("expertiseStructureSolKilicSaciInput"),
    expertiseStructureOnIcDireklerInput: byId("expertiseStructureOnIcDireklerInput"),
    expertiseStructureOrtaIcDireklerInput: byId("expertiseStructureOrtaIcDireklerInput"),
    expertiseStructureOnArkaPanelInput: byId("expertiseStructureOnArkaPanelInput"),
    expertiseStructureSagMarsbiyelInput: byId("expertiseStructureSagMarsbiyelInput"),
    expertiseStructureSolMarsbiyelInput: byId("expertiseStructureSolMarsbiyelInput"),
    expertiseStructureSagUstDireklerInput: byId("expertiseStructureSagUstDireklerInput"),
    expertiseStructureSolUstDireklerInput: byId("expertiseStructureSolUstDireklerInput"),
    expertiseMechanicalYagKacagiInput: byId("expertiseMechanicalYagKacagiInput"),
    expertiseMechanicalSanzimanInput: byId("expertiseMechanicalSanzimanInput"),
    expertiseMechanicalTurboInput: byId("expertiseMechanicalTurboInput"),
    expertiseMechanicalRadyatorInput: byId("expertiseMechanicalRadyatorInput"),
    expertiseMechanicalIntercoolerInput: byId("expertiseMechanicalIntercoolerInput"),
    expertiseMechanicalOnArkaTakimInput: byId("expertiseMechanicalOnArkaTakimInput"),
    expertiseTireGeneralInput: byId("expertiseTireGeneralInput"),
    auctionResetBtn: byId("auctionResetBtn"),
    auctionFormTitle: byId("auctionFormTitle"),
    auctionSaveBtn: byId("auctionSaveBtn"),
    auctionRows: byId("auctionRows"),
    filterOrderForm: byId("filterOrderForm"),
    filterOrderGroups: byId("filterOrderGroups"),
    filterOrderCategories: byId("filterOrderCategories"),
    filterOrderCities: byId("filterOrderCities"),
    filterOrderDistricts: byId("filterOrderDistricts"),
    filterOrderNeighborhoods: byId("filterOrderNeighborhoods"),
    filterOrderResetBtn: byId("filterOrderResetBtn"),
    membershipPlansSection: byId("membershipPlansSection"),
    membershipPlansList: byId("membershipPlansList"),
    addMembershipPlanBtn: byId("addMembershipPlanBtn"),
};
const VEHICLE_EXPERTISE_STRUCTURE_INPUTS = {
    sag_podye: elements.expertiseStructureSagPodyeInput,
    sol_podye: elements.expertiseStructureSolPodyeInput,
    sag_kilic_saci: elements.expertiseStructureSagKilicSaciInput,
    sol_kilic_saci: elements.expertiseStructureSolKilicSaciInput,
    on_ic_direkler: elements.expertiseStructureOnIcDireklerInput,
    orta_ic_direkler_arka_kilit_karsiliklari: elements.expertiseStructureOrtaIcDireklerInput,
    on_panel_arka_panel: elements.expertiseStructureOnArkaPanelInput,
    sag_marsbiyel: elements.expertiseStructureSagMarsbiyelInput,
    sol_marsbiyel: elements.expertiseStructureSolMarsbiyelInput,
    sag_ust_direkler_frangart: elements.expertiseStructureSagUstDireklerInput,
    sol_ust_direkler_frangart: elements.expertiseStructureSolUstDireklerInput,
};
const VEHICLE_EXPERTISE_MECHANICAL_INPUTS = {
    motor_alt_ust_yag_kacagi: elements.expertiseMechanicalYagKacagiInput,
    sanziman: elements.expertiseMechanicalSanzimanInput,
    turbo: elements.expertiseMechanicalTurboInput,
    radyator: elements.expertiseMechanicalRadyatorInput,
    intercooler: elements.expertiseMechanicalIntercoolerInput,
    on_arka_takim: elements.expertiseMechanicalOnArkaTakimInput,
};
function getAuctionFieldBinding(fieldKey) {
    if (fieldKey === "lotNo")
        return { key: fieldKey, label: "Ihale No", element: elements.auctionLotNoInput };
    if (fieldKey === "title")
        return { key: fieldKey, label: "Ihale Basligi", element: elements.auctionTitleInput };
    if (fieldKey === "groupId")
        return { key: fieldKey, label: "Urun Grubu", element: elements.auctionGroupSelect };
    if (fieldKey === "categoryId")
        return { key: fieldKey, label: "Kategori", element: elements.auctionCategorySelect };
    if (fieldKey === "startsAt")
        return { key: fieldKey, label: "Baslangic Tarihi", element: elements.auctionStartsAtInput };
    if (fieldKey === "endsAt")
        return { key: fieldKey, label: "Bitis Tarihi", element: elements.auctionEndsAtInput };
    if (fieldKey === "startPrice")
        return { key: fieldKey, label: "Baslangic Bedeli", element: elements.auctionStartPriceInput };
    if (fieldKey === "minIncrement")
        return { key: fieldKey, label: "Minimum Artis", element: elements.auctionMinIncrementInput };
    if (fieldKey === "images")
        return { key: fieldKey, label: "Arac Gorselleri", element: elements.auctionImageDropzone };
    if (fieldKey === "documentFiles")
        return { key: fieldKey, label: "Dokumanlar", element: elements.auctionDocumentDropzone };
    return null;
}
function getAllAuctionFieldBindings() {
    return AUCTION_REQUIRED_FIELD_KEYS.map((key) => getAuctionFieldBinding(key)).filter((item) => item !== null);
}
function ensureVehicleConditionLayoutEditorMarkup() {
    const mapRoot = elements.auctionVehicleConditionMap;
    if (!mapRoot)
        return;
    const editor = mapRoot.closest(".conditionEditor");
    if (!editor)
        return;
    const exists = editor.querySelector("#auctionVehicleConditionPartSelect");
    if (!exists) {
        mapRoot.insertAdjacentHTML("beforebegin", `
      <div class="conditionLayoutTools">
        <label class="conditionMiniField">
          <span>Parca</span>
          <select id="auctionVehicleConditionPartSelect"></select>
        </label>
        <label class="conditionMiniField conditionStepField">
          <span>Adim (px)</span>
          <input id="auctionVehicleConditionStepInput" type="number" min="1" max="20" step="1" value="2">
        </label>
        <label class="conditionMiniField conditionScaleField">
          <span>Olcek (%)</span>
          <input id="auctionVehicleConditionScaleInput" type="number" min="70" max="170" step="1" value="100">
        </label>
        <label class="conditionMiniField conditionOffsetField">
          <span>X</span>
          <input id="auctionVehicleConditionOffsetXInput" type="number" readonly value="0">
        </label>
        <label class="conditionMiniField conditionOffsetField">
          <span>Y</span>
          <input id="auctionVehicleConditionOffsetYInput" type="number" readonly value="0">
        </label>
        <div class="conditionMovePad" role="group" aria-label="Parca konumlandirma">
          <button class="miniBtn iconBtn" type="button" id="auctionVehicleConditionMoveUpBtn" title="Yukari" aria-label="Yukari">↑</button>
          <button class="miniBtn iconBtn" type="button" id="auctionVehicleConditionMoveLeftBtn" title="Sola" aria-label="Sola">←</button>
          <button class="miniBtn iconBtn" type="button" id="auctionVehicleConditionMoveRightBtn" title="Saga" aria-label="Saga">→</button>
          <button class="miniBtn iconBtn" type="button" id="auctionVehicleConditionMoveDownBtn" title="Asagi" aria-label="Asagi">↓</button>
        </div>
        <div class="conditionScalePad" role="group" aria-label="Sema olcekleme">
          <button class="miniBtn iconBtn" type="button" id="auctionVehicleConditionScaleDownBtn" title="Olcegi kucult" aria-label="Olcegi kucult">-</button>
          <button class="miniBtn iconBtn" type="button" id="auctionVehicleConditionScaleUpBtn" title="Olcegi buyut" aria-label="Olcegi buyut">+</button>
          <button class="miniBtn" type="button" id="auctionVehicleConditionScaleResetBtn">Olcegi Sifirla</button>
        </div>
        <div class="conditionLayoutActions">
          <button class="miniBtn" type="button" id="auctionVehicleConditionResetPartBtn">Parcayi Sifirla</button>
          <button class="miniBtn" type="button" id="auctionVehicleConditionResetLayoutBtn">Tum Konumlari Sifirla</button>
          <button class="miniBtn success" type="button" id="auctionVehicleConditionSaveLayoutBtn">Konumlari Kaydet</button>
        </div>
      </div>
      `);
    }
    elements.auctionVehicleConditionPartSelect = byId("auctionVehicleConditionPartSelect");
    elements.auctionVehicleConditionStepInput = byId("auctionVehicleConditionStepInput");
    elements.auctionVehicleConditionOffsetXInput = byId("auctionVehicleConditionOffsetXInput");
    elements.auctionVehicleConditionOffsetYInput = byId("auctionVehicleConditionOffsetYInput");
    elements.auctionVehicleConditionScaleInput = byId("auctionVehicleConditionScaleInput");
    elements.auctionVehicleConditionScaleDownBtn = byId("auctionVehicleConditionScaleDownBtn");
    elements.auctionVehicleConditionScaleUpBtn = byId("auctionVehicleConditionScaleUpBtn");
    elements.auctionVehicleConditionScaleResetBtn = byId("auctionVehicleConditionScaleResetBtn");
    elements.auctionVehicleConditionMoveUpBtn = byId("auctionVehicleConditionMoveUpBtn");
    elements.auctionVehicleConditionMoveLeftBtn = byId("auctionVehicleConditionMoveLeftBtn");
    elements.auctionVehicleConditionMoveRightBtn = byId("auctionVehicleConditionMoveRightBtn");
    elements.auctionVehicleConditionMoveDownBtn = byId("auctionVehicleConditionMoveDownBtn");
    elements.auctionVehicleConditionResetPartBtn = byId("auctionVehicleConditionResetPartBtn");
    elements.auctionVehicleConditionResetLayoutBtn = byId("auctionVehicleConditionResetLayoutBtn");
    elements.auctionVehicleConditionSaveLayoutBtn = byId("auctionVehicleConditionSaveLayoutBtn");
    const layoutTools = editor.querySelector(".conditionLayoutTools");
    if (layoutTools)
        layoutTools.classList.toggle("hide", state.currentUser?.permissions?.["auctions.layout"] !== true);
    const toolbar = editor.querySelector("#auctionVehicleConditionToolbar");
    if (toolbar && toolbar.nextElementSibling !== mapRoot) {
        mapRoot.insertAdjacentElement("beforebegin", toolbar);
    }
}
init().catch((error) => {
    console.error(error);
    setStatus(error.message || "Yonetim paneli yuklenemedi.", "error");
});
async function init() {
    ensureVehicleConditionLayoutEditorMarkup();
    const expertiseUploadBlock = elements.auctionExpertiseDropzone?.closest(".uploadBlock");
    if (expertiseUploadBlock)
        expertiseUploadBlock.classList.add("hide");
    const extraEquipmentSection = elements.auctionExtraEquipmentInput?.closest(".formSection");
    if (extraEquipmentSection)
        extraEquipmentSection.classList.add("hide");
    markRequiredAuctionLabels();
    await bootstrapData();
    bindEvents();
    renderAll();
}
async function bootstrapData() {
    const data = await apiFetch("/api/admin/bootstrap");
    applyBootstrapPayload(data);
}
async function reloadAll() {
    const data = await apiFetch("/api/admin/bootstrap");
    applyBootstrapPayload(data);
}
function applyBootstrapPayload(data) {
    state.currentUser = data.user || null;
    if (Array.isArray(data.permissionDefs) && data.permissionDefs.length > 0) {
        state.permissionDefs = data.permissionDefs
            .map((item) => ({ key: String(item.key || ""), label: String(item.label || item.key || "") }))
            .filter((item) => item.key);
    }
    state.users = Array.isArray(data.users) ? data.users : [];
    state.groups = Array.isArray(data.groups) ? data.groups : [];
    state.categories = Array.isArray(data.categories) ? data.categories : [];
    state.auctions = Array.isArray(data.auctions) ? data.auctions : [];
    state.filterOrdering = normalizeFilterOrderingPayload(data.filterOrdering);
    state.auctionVehicleConditionLayout = normalizeVehicleConditionLayout(data.vehicleConditionLayout || {});
    state.auctionVehicleConditionScale = normalizeVehicleConditionScale(data.vehicleConditionScale);
    if (!isVehicleConditionPartKey(String(state.auctionVehicleConditionSelectedPart || ""))) {
        state.auctionVehicleConditionSelectedPart = VEHICLE_CONDITION_PARTS[0]?.key || "";
    }
    const who = state.currentUser
        ? `${state.currentUser.name || "Yonetici"} (${state.currentUser.email || "-"})`
        : "Oturum bulunamadi";
    elements.sessionBox.textContent = who;
}
function bindEvents() {
    elements.refreshBtn.addEventListener("click", async () => {
        await safeAction(elements.refreshBtn, async () => {
            await reloadAll();
            renderAll();
        });
    });
    elements.searchInput.addEventListener("input", () => {
        state.query = String(elements.searchInput.value || "").trim().toLowerCase();
        state.userDetailOpen = false;
        renderUsers();
    });
    elements.catalogSearchInput.addEventListener("input", () => {
        state.catalogQuery = String(elements.catalogSearchInput.value || "").trim().toLowerCase();
        renderCatalog();
    });
    elements.categoryGroupSelect.addEventListener("change", () => {
        renderCatalog();
    });
    elements.auctionSearchInput.addEventListener("input", () => {
        state.auctionQuery = String(elements.auctionSearchInput.value || "").trim().toLowerCase();
        renderAuctions();
    });
    elements.tabs.addEventListener("click", (event) => {
        const btn = event.target.closest("button[data-tab]");
        if (!btn)
            return;
        setStatus("", "ok");
        state.activeTab = String(btn.dataset.tab || "users");
        renderTabs();
    });
    bindUserEvents();
    bindCatalogEvents();
    bindAuctionEvents();
    bindSettingsEvents();
    bindContentEvents();
}
function bindUserEvents() {
    const openAssistantBtn = byId("openAssistantFormBtn");
    const assistantForm = byId("assistantForm");
    const assistantModal = byId("assistantFormModal");
    const closeAssistantModal = () => {
        assistantForm.reset();
        assistantModal.classList.add("hide");
        if (elements.auctionModal?.classList.contains("hide") && elements.auctionBidsModal?.classList.contains("hide")) {
            document.body.classList.remove("modalOpen");
        }
    };
    openAssistantBtn.addEventListener("click", () => {
        if (state.currentUser?.role !== ROLE_ADMIN)
            return;
        assistantForm.reset();
        assistantModal.classList.remove("hide");
        document.body.classList.add("modalOpen");
        assistantForm.elements.namedItem("name")?.focus();
    });
    byId("cancelAssistantFormBtn").addEventListener("click", closeAssistantModal);
    byId("closeAssistantFormBtn").addEventListener("click", closeAssistantModal);
    assistantModal.addEventListener("click", (event) => {
        const target = event.target;
        if (!target.closest("[data-action='close-user-modal']"))
            return;
        closeAssistantModal();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape")
            return;
        if (assistantModal.classList.contains("hide"))
            return;
        closeAssistantModal();
    });
    assistantForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const submitBtn = assistantForm.querySelector('button[type="submit"]');
        const data = new FormData(assistantForm);
        await safeAction(submitBtn, async () => {
            const result = await apiFetch("/api/admin/users", {
                method: "POST",
                body: {
                    name: data.get("name"),
                    email: data.get("email"),
                    password: data.get("password"),
                    role: data.get("role"),
                },
            });
            closeAssistantModal();
            state.query = "";
            elements.searchInput.value = "";
            state.selectedUserId = String(result.id || "");
            state.userDetailOpen = true;
            await loadUsers();
            renderUsers();
            renderStats();
            setStatus(String(result.message || "Kullanıcı oluşturuldu."), "ok");
        });
    });
    byId("userDetailBackBtn").addEventListener("click", () => {
        state.userDetailOpen = false;
        state.selectedUserId = "";
        renderUsers();
    });
    elements.userList.addEventListener("click", async (event) => {
        const target = event.target;
        const selectItem = target.closest("[data-action='open-user']");
        if (!selectItem)
            return;
        const userId = String(selectItem.dataset.userId || "");
        if (!userId)
            return;
        state.selectedUserId = userId;
        state.userDetailOpen = true;
        renderUsers();
    });
    elements.userDetail.addEventListener("click", async (event) => {
        const target = event.target;
        const actionBtn = target.closest("button[data-action]");
        if (!actionBtn)
            return;
        const action = String(actionBtn.dataset.action || "");
        const userId = String(actionBtn.dataset.userId || "");
        if (!userId)
            return;
        if (action === "toggle-status") {
            const disabled = actionBtn.dataset.disabled === "true";
            await safeAction(actionBtn, async () => {
                await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}/status`, {
                    method: "POST",
                    body: { disabled: !disabled },
                });
                await loadUsers();
                renderUsers();
                renderStats();
                setStatus(!disabled ? "Kullanici pasife alindi." : "Kullanici aktif edildi.", "ok");
            });
            return;
        }
        if (action === "revoke-sessions") {
            await safeAction(actionBtn, async () => {
                await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}/revoke-sessions`, {
                    method: "POST",
                    body: {},
                });
                setStatus("Kullanici oturumlari sonlandirildi.", "ok");
            });
            return;
        }
        if (action === "approve-user") {
            await safeAction(actionBtn, async () => {
                await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}/approve`, { method: "PUT", body: {} });
                await loadUsers();
                renderUsers();
                renderStats();
                setStatus("Kullanici onaylandi.", "ok");
            });
            return;
        }
        if (action === "reject-user") {
            await safeAction(actionBtn, async () => {
                await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}/reject`, { method: "PUT", body: {} });
                await loadUsers();
                renderUsers();
                renderStats();
                setStatus("Kullanici reddedildi.", "ok");
            });
            return;
        }
        if (action === "delete-user") {
            if (!confirm("Bu kullaniciyi silmek istediginize emin misiniz? Bu islem geri alinamaz."))
                return;
            await safeAction(actionBtn, async () => {
                await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}`, { method: "DELETE" });
                state.selectedUserId = "";
                state.userDetailOpen = false;
                await loadUsers();
                renderUsers();
                renderStats();
                setStatus("Kullanici silindi.", "ok");
            });
            return;
        }
    });
    elements.userDetail.addEventListener("change", async (event) => {
        const target = event.target;
        const roleSelect = target.closest("select[data-action='change-role']");
        if (roleSelect) {
            const userId = String(roleSelect.dataset.userId || "");
            const role = String(roleSelect.value || "").trim();
            if (!userId || !role)
                return;
            if (!confirm("Rol değiştiğinde bu kullanıcının özel yetkileri sıfırlanır. Devam edilsin mi?")) {
                renderUsers();
                return;
            }
            await safeAction(roleSelect, async () => {
                await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}/role`, {
                    method: "POST",
                    body: { role },
                });
                await loadUsers();
                renderUsers();
                renderStats();
                setStatus("Rol guncellendi.", "ok");
            });
            return;
        }
        const permissionSwitch = target.closest("input[data-action='toggle-permission']");
        if (!permissionSwitch)
            return;
        const userId = String(permissionSwitch.dataset.userId || "");
        const permissionKey = String(permissionSwitch.dataset.permissionKey || "");
        if (!userId || !permissionKey)
            return;
        const enabled = permissionSwitch.checked === true;
        await safeAction(permissionSwitch, async () => {
            await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}/permissions`, {
                method: "POST",
                body: { permissionKey, enabled },
            });
            await loadUsers();
            renderUsers();
            setStatus("Yetki guncellendi.", "ok");
        }, {
            onError: () => {
                permissionSwitch.checked = !enabled;
            },
        });
    });
    elements.userDetail.addEventListener("submit", async (event) => {
        const target = event.target;
        const form = target.closest("form[data-action='change-password']");
        if (!form)
            return;
        event.preventDefault();
        const userId = String(form.dataset.userId || "");
        const passwordInput = form.querySelector("input[name='newPassword']");
        const confirmInput = form.querySelector("input[name='confirmPassword']");
        const submitBtn = form.querySelector("button[type='submit']");
        if (!userId || !passwordInput || !confirmInput || !submitBtn)
            return;
        const newPassword = String(passwordInput.value || "").trim();
        const confirmPassword = String(confirmInput.value || "").trim();
        if (newPassword.length < 8) {
            setStatus("Sifre en az 8 karakter olmalidir.", "error");
            passwordInput.focus();
            return;
        }
        if (newPassword !== confirmPassword) {
            setStatus("Sifre tekrar alani eslesmiyor.", "error");
            confirmInput.focus();
            return;
        }
        await safeAction(submitBtn, async () => {
            await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}/password`, {
                method: "POST",
                body: { newPassword },
            });
            passwordInput.value = "";
            confirmInput.value = "";
            setStatus("Kullanici sifresi guncellendi. Aktif oturumlar kapatildi.", "ok");
        });
    });
}
function bindCatalogEvents() {
    elements.groupForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const name = String(elements.groupNameInput.value || "").trim();
        if (!name) {
            setStatus("Urun grubu adi zorunludur.", "error");
            return;
        }
        const sortOrder = (state.groups.reduce((max, row) => Math.max(max, Number(row.sort_order || 0)), 0) || 0) + 10;
        const payload = { name, sortOrder, isActive: true };
        await safeAction(elements.groupForm, async () => {
            await apiFetch("/api/admin/product-groups", { method: "POST", body: payload });
            resetGroupForm();
            await loadCatalog();
            renderCatalog();
            renderStats();
            setStatus("Urun grubu eklendi.", "ok");
        });
    });
    elements.groupRows.addEventListener("click", async (event) => {
        const btn = event.target.closest("button[data-action]");
        if (!btn)
            return;
        const action = String(btn.dataset.action || "");
        const groupId = String(btn.dataset.id || "");
        const group = state.groups.find((x) => x.id === groupId);
        if (!group)
            return;
        if (action === "move-group-up" || action === "move-group-down") {
            const direction = action === "move-group-up" ? -1 : 1;
            await safeAction(btn, async () => {
                const moved = await moveGroupSortOrder(groupId, direction);
                if (!moved) {
                    setStatus(direction < 0 ? "Urun grubu zaten en ustte." : "Urun grubu zaten en altta.", "warn");
                    return;
                }
                await loadCatalog();
                renderCatalog();
                setStatus("Urun grubu sirasi guncellendi.", "ok");
            });
            return;
        }
        if (action === "rename-group") {
            const nextName = prompt("Yeni urun grubu adini girin:", String(group.name || "")) || "";
            const name = String(nextName || "").trim();
            if (!name || name === String(group.name || "").trim())
                return;
            await safeAction(btn, async () => {
                await apiFetch(`/api/admin/product-groups/${encodeURIComponent(groupId)}`, {
                    method: "PUT",
                    body: { name },
                });
                await loadCatalog();
                renderCatalog();
                setStatus("Urun grubu adi guncellendi.", "ok");
            });
            return;
        }
        if (action === "toggle-group") {
            await safeAction(btn, async () => {
                await apiFetch(`/api/admin/product-groups/${encodeURIComponent(groupId)}`, {
                    method: "PUT",
                    body: { isActive: Number(group.is_active || 0) !== 1 },
                });
                await loadCatalog();
                renderCatalog();
                setStatus("Urun grubu durumu guncellendi.", "ok");
            });
            return;
        }
        if (action === "delete-group") {
            if (!confirm(`"${group.name}" urun grubunu silmek istiyor musunuz?`))
                return;
            await safeAction(btn, async () => {
                await apiFetch(`/api/admin/product-groups/${encodeURIComponent(groupId)}`, { method: "DELETE" });
                await loadCatalog();
                renderCatalog();
                renderStats();
                setStatus("Urun grubu silindi.", "ok");
            });
        }
    });
    elements.categoryForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const groupId = String(elements.categoryGroupSelect.value || "").trim();
        const name = String(elements.categoryNameInput.value || "").trim();
        if (!groupId || !name) {
            setStatus("Kategori grubu ve adi zorunludur.", "error");
            return;
        }
        const sortOrder = (state.categories
            .filter((row) => String(row.group_id || "") === groupId)
            .reduce((max, row) => Math.max(max, Number(row.sort_order || 0)), 0) || 0) + 10;
        const payload = { groupId, name, sortOrder, isActive: true };
        await safeAction(elements.categoryForm, async () => {
            await apiFetch("/api/admin/categories", { method: "POST", body: payload });
            resetCategoryForm();
            await loadCatalog();
            renderCatalog();
            renderStats();
            setStatus("Kategori eklendi.", "ok");
        });
    });
    elements.categoryRows.addEventListener("click", async (event) => {
        const btn = event.target.closest("button[data-action]");
        if (!btn)
            return;
        const action = String(btn.dataset.action || "");
        const categoryId = String(btn.dataset.id || "");
        const category = state.categories.find((x) => x.id === categoryId);
        if (!category)
            return;
        if (action === "move-category-up" || action === "move-category-down") {
            const direction = action === "move-category-up" ? -1 : 1;
            await safeAction(btn, async () => {
                const moved = await moveCategorySortOrder(categoryId, direction);
                if (!moved) {
                    setStatus(direction < 0 ? "Kategori zaten en ustte." : "Kategori zaten en altta.", "warn");
                    return;
                }
                await loadCatalog();
                renderCatalog();
                setStatus("Kategori sirasi guncellendi.", "ok");
            });
            return;
        }
        if (action === "rename-category") {
            const nextName = prompt("Yeni kategori adini girin:", String(category.name || "")) || "";
            const name = String(nextName || "").trim();
            if (!name || name === String(category.name || "").trim())
                return;
            await safeAction(btn, async () => {
                await apiFetch(`/api/admin/categories/${encodeURIComponent(categoryId)}`, {
                    method: "PUT",
                    body: { name },
                });
                await loadCatalog();
                renderCatalog();
                setStatus("Kategori adi guncellendi.", "ok");
            });
            return;
        }
        if (action === "toggle-category") {
            await safeAction(btn, async () => {
                await apiFetch(`/api/admin/categories/${encodeURIComponent(categoryId)}`, {
                    method: "PUT",
                    body: { isActive: Number(category.is_active || 0) !== 1 },
                });
                await loadCatalog();
                renderCatalog();
                setStatus("Kategori durumu guncellendi.", "ok");
            });
            return;
        }
        if (action === "delete-category") {
            if (!confirm(`"${category.name}" kategorisini silmek istiyor musunuz?`))
                return;
            await safeAction(btn, async () => {
                await apiFetch(`/api/admin/categories/${encodeURIComponent(categoryId)}`, { method: "DELETE" });
                await loadCatalog();
                renderCatalog();
                renderStats();
                setStatus("Kategori silindi.", "ok");
            });
        }
    });
}
function bindSettingsEvents() {
    if (!elements.filterOrderForm)
        return;
    elements.filterOrderForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const payload = {
            productGroups: parseOrderListInput(readTextControlValue(elements.filterOrderGroups)),
            categories: parseOrderListInput(readTextControlValue(elements.filterOrderCategories)),
            cities: parseOrderListInput(readTextControlValue(elements.filterOrderCities)),
            districts: parseOrderListInput(readTextControlValue(elements.filterOrderDistricts)),
            neighborhoods: parseOrderListInput(readTextControlValue(elements.filterOrderNeighborhoods)),
        };
        await safeAction(elements.filterOrderForm, async () => {
            const data = await apiFetch("/api/admin/filter-ordering", {
                method: "POST",
                body: payload,
            });
            state.filterOrdering = normalizeFilterOrderingPayload(data);
            renderSettings();
            setStatus("Filtre siralamalari guncellendi.", "ok");
        });
    });
    elements.filterOrderResetBtn.addEventListener("click", () => {
        const normalized = normalizeFilterOrderingPayload(state.filterOrdering);
        fillFilterOrderEditorWithOptions(normalized.options);
        setStatus("Varsayilan liste duzenleme alanina getirildi. Kaydetmek icin butona basin.", "warn");
    });
    if (state.currentUser?.permissions?.["settings.manage"])
        loadMembershipPlans();
}
function bindAuctionEvents() {
    elements.openAuctionFormBtn.addEventListener("click", () => {
        resetAuctionForm();
        showAuctionForm();
    });
    elements.auctionFormCloseBtn.addEventListener("click", () => {
        hideAuctionForm();
    });
    elements.auctionBidsCloseBtn?.addEventListener("click", () => {
        hideAuctionBidsModal();
    });
    elements.auctionModal.addEventListener("click", (event) => {
        const target = event.target;
        const closeAction = target.closest("[data-action='close-auction-modal']");
        if (!closeAction)
            return;
        hideAuctionForm();
    });
    elements.auctionBidsModal?.addEventListener("click", (event) => {
        const target = event.target;
        const closeAction = target.closest("[data-action='close-auction-bids-modal']");
        if (!closeAction)
            return;
        hideAuctionBidsModal();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape")
            return;
        if (elements.auctionBidsModal && !elements.auctionBidsModal.classList.contains("hide")) {
            hideAuctionBidsModal();
            return;
        }
        if (elements.auctionModal.classList.contains("hide"))
            return;
        hideAuctionForm();
    });
    elements.auctionGroupSelect.addEventListener("change", () => {
        fillAuctionCategorySelect();
        renderAuctionVehicleSection();
        renderAuctionMachineSection();
    });
    elements.auctionCategorySelect.addEventListener("change", () => {
        renderAuctionMachineSection();
    });
    elements.auctionCityInput.addEventListener("change", () => {
        elements.auctionDistrictInput.value = "";
        elements.auctionNeighborhoodInput.value = "";
    });
    elements.auctionVehicleBrandInput.addEventListener("change", () => {
        fillAuctionVehicleModelSelect("");
    });
    elements.auctionLotNoInput.addEventListener("input", () => {
        const start = elements.auctionLotNoInput.selectionStart;
        const end = elements.auctionLotNoInput.selectionEnd;
        elements.auctionLotNoInput.value = String(elements.auctionLotNoInput.value || "").toUpperCase();
        if (start !== null && end !== null) {
            elements.auctionLotNoInput.setSelectionRange(start, end);
        }
    });
    elements.auctionVehicleChassisNoInput.addEventListener("input", () => {
        const start = elements.auctionVehicleChassisNoInput.selectionStart;
        const end = elements.auctionVehicleChassisNoInput.selectionEnd;
        elements.auctionVehicleChassisNoInput.value = String(elements.auctionVehicleChassisNoInput.value || "").toUpperCase();
        if (start !== null && end !== null) {
            elements.auctionVehicleChassisNoInput.setSelectionRange(start, end);
        }
    });
    const closeDatePicker = (input) => {
        input.addEventListener("change", () => {
            window.setTimeout(() => input.blur(), 0);
        });
    };
    closeDatePicker(elements.auctionStartsAtInput);
    closeDatePicker(elements.auctionEndsAtInput);
    elements.auctionVehicleConditionToolbar.addEventListener("click", (event) => {
        const btn = event.target.closest("button[data-condition-status]");
        if (!btn || btn.disabled)
            return;
        const nextStatus = normalizeVehicleConditionStatusKey(btn.dataset.conditionStatus);
        const partKey = String(state.auctionVehicleConditionSelectedPart || "");
        if (!nextStatus || !state.auctionVehicleConditionPartPicked || !isVehicleConditionPartKey(partKey))
            return;
        setVehicleConditionPartStatus(partKey, nextStatus);
        renderAuctionVehicleConditionMap();
    });
    elements.auctionVehicleConditionMap.addEventListener("click", (event) => {
        const partNode = event.target?.closest("[data-part-key]");
        if (!partNode)
            return;
        const partKey = String(partNode.dataset?.partKey || "").trim();
        if (!isVehicleConditionPartKey(partKey))
            return;
        state.auctionVehicleConditionSelectedPart = partKey;
        state.auctionVehicleConditionPartPicked = true;
        renderAuctionVehicleConditionMap();
    });
    elements.auctionVehicleConditionResetBtn.addEventListener("click", () => {
        state.auctionVehicleConditionMap = {};
        renderAuctionVehicleConditionMap();
        setStatus("Kaporta haritasi temizlendi.", "ok");
    });
    if (elements.auctionVehicleConditionPartSelect &&
        elements.auctionVehicleConditionStepInput &&
        elements.auctionVehicleConditionScaleInput &&
        elements.auctionVehicleConditionScaleDownBtn &&
        elements.auctionVehicleConditionScaleUpBtn &&
        elements.auctionVehicleConditionScaleResetBtn &&
        elements.auctionVehicleConditionMoveUpBtn &&
        elements.auctionVehicleConditionMoveDownBtn &&
        elements.auctionVehicleConditionMoveLeftBtn &&
        elements.auctionVehicleConditionMoveRightBtn &&
        elements.auctionVehicleConditionResetPartBtn &&
        elements.auctionVehicleConditionResetLayoutBtn &&
        elements.auctionVehicleConditionSaveLayoutBtn) {
        elements.auctionVehicleConditionPartSelect.addEventListener("change", () => {
            const nextPart = String(elements.auctionVehicleConditionPartSelect.value || "");
            if (!isVehicleConditionPartKey(nextPart))
                return;
            state.auctionVehicleConditionSelectedPart = nextPart;
            state.auctionVehicleConditionPartPicked = true;
            syncVehicleConditionLayoutControls();
            renderAuctionVehicleConditionMap();
        });
        elements.auctionVehicleConditionStepInput.addEventListener("change", () => {
            state.auctionVehicleConditionStep = normalizeVehicleConditionLayoutStep(elements.auctionVehicleConditionStepInput.value);
            syncVehicleConditionLayoutControls();
        });
        elements.auctionVehicleConditionScaleInput.addEventListener("change", () => {
            state.auctionVehicleConditionScale = normalizeVehicleConditionScalePercentInput(elements.auctionVehicleConditionScaleInput.value);
            renderAuctionVehicleConditionMap();
            syncVehicleConditionLayoutControls();
            queueVehicleConditionLayoutAutosave();
        });
        const moveSelectedPart = (dx, dy) => {
            const partKey = String(state.auctionVehicleConditionSelectedPart || "");
            if (!isVehicleConditionPartKey(partKey))
                return;
            const step = normalizeVehicleConditionLayoutStep(state.auctionVehicleConditionStep);
            state.auctionVehicleConditionStep = step;
            shiftVehicleConditionPartOffset(partKey, dx * step, dy * step);
            renderAuctionVehicleConditionMap();
            syncVehicleConditionLayoutControls();
            queueVehicleConditionLayoutAutosave();
        };
        const shiftScale = (deltaPercent) => {
            const currentPercent = Math.round(normalizeVehicleConditionScale(state.auctionVehicleConditionScale) * 100);
            state.auctionVehicleConditionScale = normalizeVehicleConditionScalePercentInput(currentPercent + deltaPercent);
            renderAuctionVehicleConditionMap();
            syncVehicleConditionLayoutControls();
            queueVehicleConditionLayoutAutosave();
        };
        elements.auctionVehicleConditionMoveUpBtn.addEventListener("click", () => moveSelectedPart(0, -1));
        elements.auctionVehicleConditionMoveDownBtn.addEventListener("click", () => moveSelectedPart(0, 1));
        elements.auctionVehicleConditionMoveLeftBtn.addEventListener("click", () => moveSelectedPart(-1, 0));
        elements.auctionVehicleConditionMoveRightBtn.addEventListener("click", () => moveSelectedPart(1, 0));
        elements.auctionVehicleConditionScaleDownBtn.addEventListener("click", () => shiftScale(-2));
        elements.auctionVehicleConditionScaleUpBtn.addEventListener("click", () => shiftScale(2));
        elements.auctionVehicleConditionScaleResetBtn.addEventListener("click", () => {
            state.auctionVehicleConditionScale = VEHICLE_CONDITION_SCALE_DEFAULT;
            renderAuctionVehicleConditionMap();
            syncVehicleConditionLayoutControls();
            queueVehicleConditionLayoutAutosave();
            setStatus("Sema olcegi varsayilan degere getirildi.", "ok");
        });
        elements.auctionVehicleConditionResetPartBtn.addEventListener("click", () => {
            const partKey = String(state.auctionVehicleConditionSelectedPart || "");
            if (!isVehicleConditionPartKey(partKey))
                return;
            setVehicleConditionPartOffset(partKey, 0, 0);
            renderAuctionVehicleConditionMap();
            syncVehicleConditionLayoutControls();
            queueVehicleConditionLayoutAutosave();
            setStatus("Secili parcanin konumu sifirlandi.", "ok");
        });
        elements.auctionVehicleConditionResetLayoutBtn.addEventListener("click", () => {
            state.auctionVehicleConditionLayout = createDefaultVehicleConditionLayout();
            renderAuctionVehicleConditionMap();
            syncVehicleConditionLayoutControls();
            queueVehicleConditionLayoutAutosave();
            setStatus("Tum parca konumlari sifirlandi.", "ok");
        });
        elements.auctionVehicleConditionSaveLayoutBtn.addEventListener("click", async () => {
            await safeAction(elements.auctionVehicleConditionSaveLayoutBtn, async () => {
                if (state.auctionVehicleConditionLayoutSaveTimer) {
                    window.clearTimeout(state.auctionVehicleConditionLayoutSaveTimer);
                    state.auctionVehicleConditionLayoutSaveTimer = null;
                }
                await persistVehicleConditionLayout(false);
            });
        });
    }
    elements.auctionImagePickBtn.addEventListener("click", () => {
        elements.auctionImageFileInput.click();
    });
    bindDropzoneUpload(elements.auctionImageDropzone, elements.auctionImageFileInput, async (files) => {
        await addAuctionImagesFromFiles(files);
    });
    elements.auctionImageFileInput.addEventListener("change", async () => {
        const files = Array.from(elements.auctionImageFileInput.files || []);
        if (files.length < 1)
            return;
        await addAuctionImagesFromFiles(files);
        elements.auctionImageFileInput.value = "";
    });
    elements.auctionImageClearBtn.addEventListener("click", () => {
        clearAuctionImageSelection();
        setStatus("Yuklenen tum gorseller temizlendi.", "ok");
    });
    elements.auctionImageGallery.addEventListener("click", (event) => {
        const btn = event.target.closest("button[data-remove-image-index]");
        if (!btn)
            return;
        const index = Number(btn.dataset.removeImageIndex || -1);
        if (!Number.isFinite(index) || index < 0)
            return;
        state.auctionImageDataUrls = state.auctionImageDataUrls.filter((_, i) => i !== index);
        renderAuctionImageGallery();
    });
    elements.auctionExpertisePickBtn.addEventListener("click", () => {
        elements.auctionExpertiseFileInput.click();
    });
    bindDropzoneUpload(elements.auctionExpertiseDropzone, elements.auctionExpertiseFileInput, async (files) => {
        await addReportFiles(files, "expertise");
    });
    elements.auctionExpertiseFileInput.addEventListener("change", async () => {
        const files = Array.from(elements.auctionExpertiseFileInput.files || []);
        if (files.length < 1)
            return;
        await addReportFiles(files, "expertise");
        elements.auctionExpertiseFileInput.value = "";
    });
    elements.auctionExpertiseClearBtn.addEventListener("click", () => {
        state.auctionExpertiseFiles = [];
        renderAuctionFileList("expertise");
        setStatus("Ekspertiz dosyalari temizlendi.", "ok");
    });
    elements.auctionExpertiseList.addEventListener("click", (event) => {
        const btn = event.target.closest("button[data-remove-expertise-index]");
        if (!btn)
            return;
        const index = Number(btn.dataset.removeExpertiseIndex || -1);
        if (!Number.isFinite(index) || index < 0)
            return;
        state.auctionExpertiseFiles = state.auctionExpertiseFiles.filter((_, i) => i !== index);
        renderAuctionFileList("expertise");
    });
    elements.auctionDocumentPickBtn.addEventListener("click", () => {
        elements.auctionDocumentFileInput.click();
    });
    bindDropzoneUpload(elements.auctionDocumentDropzone, elements.auctionDocumentFileInput, async (files) => {
        await addReportFiles(files, "document");
    });
    elements.auctionDocumentFileInput.addEventListener("change", async () => {
        const files = Array.from(elements.auctionDocumentFileInput.files || []);
        if (files.length < 1)
            return;
        await addReportFiles(files, "document");
        elements.auctionDocumentFileInput.value = "";
    });
    elements.auctionDocumentClearBtn.addEventListener("click", () => {
        state.auctionDocumentFiles = [];
        renderAuctionFileList("document");
        setStatus("Dokuman dosyalari temizlendi.", "ok");
    });
    elements.auctionDocumentList.addEventListener("click", (event) => {
        const btn = event.target.closest("button[data-remove-document-index]");
        if (!btn)
            return;
        const index = Number(btn.dataset.removeDocumentIndex || -1);
        if (!Number.isFinite(index) || index < 0)
            return;
        state.auctionDocumentFiles = state.auctionDocumentFiles.filter((_, i) => i !== index);
        renderAuctionFileList("document");
    });
    elements.auctionForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (elements.auctionSaveBtn.disabled)
            return;
        clearAuctionFieldErrors();
        showAuctionModalStatus("", "ok");
        const invalid = Array.from(elements.auctionForm.querySelectorAll("input, select, textarea"))
            .find((field) => !field.disabled && field.getClientRects().length > 0 && !field.validity.valid);
        if (invalid) {
            showAuctionModalStatus("İşaretlenen alanı kontrol edin. " + invalid.validationMessage, "error");
            invalid.closest(".fieldWrap")?.classList.add("invalid");
            invalid.focus();
            return;
        }
        const auctionId = String(elements.auctionIdInput.value || "").trim();
        const payload = readAuctionFormPayload();
        const validationIssues = validateAuctionFormPayload(payload);
        if (validationIssues.length > 0) {
            applyAuctionValidationIssues(validationIssues);
            return;
        }
        await safeAction(elements.auctionSaveBtn, async () => {
            if (auctionId) {
                await apiFetch(`/api/admin/auctions/${encodeURIComponent(auctionId)}`, { method: "PUT", body: payload });
            }
            else {
                await apiFetch("/api/admin/auctions", { method: "POST", body: payload });
            }
            clearAuctionFieldErrors();
            resetAuctionForm();
            const message = auctionId ? "İhale başarıyla güncellendi." : "İhale başarıyla eklendi.";
            setStatus(message, "ok");
            hideAuctionForm();
            try {
                await loadAuctions();
                renderAuctions();
                renderStats();
            }
            catch {
                setStatus(message + " Listeyi yenilemek için Yenile düğmesini kullanın.", "warn");
            }
        }, {
            suppressDefaultErrorStatus: true,
            onError: (error) => {
                handleAuctionSubmitError(error);
            },
        });
    });
    elements.auctionResetBtn.addEventListener("click", () => resetAuctionForm());
    elements.auctionRows.addEventListener("click", async (event) => {
        const btn = event.target.closest("button[data-action]");
        if (!btn)
            return;
        const action = String(btn.dataset.action || "");
        const auctionId = String(btn.dataset.id || "");
        const auction = state.auctions.find((x) => x.id === auctionId);
        if (!auction)
            return;
        if (action === "edit-auction") {
            fillAuctionForm(auction);
            showAuctionForm();
            state.activeTab = "auctions";
            renderTabs();
            updateFormHeadings();
            return;
        }
        if (action === "view-auction-bids") {
            await safeAction(btn, async () => {
                const data = await apiFetch(`/api/admin/auctions/${encodeURIComponent(auctionId)}/bids`);
                state.auctionBidHistory = data;
                renderAuctionBidHistoryModal();
                showAuctionBidsModal();
            });
            return;
        }
        if (action === "toggle-auction-status") {
            const nextStatusRaw = String(btn.dataset.nextStatus || "").trim().toUpperCase();
            const nextStatus = nextStatusRaw === "PASSIVE" ? "PASSIVE" : nextStatusRaw === "ACTIVE" ? "ACTIVE" : "";
            if (!nextStatus)
                return;
            await safeAction(btn, async () => {
                await apiFetch(`/api/admin/auctions/${encodeURIComponent(auctionId)}/status`, {
                    method: "POST",
                    body: { status: nextStatus },
                });
                await loadAuctions();
                renderAuctions();
                renderStats();
                setStatus(nextStatus === "PASSIVE" ? "Ihale pasife alindi." : "Ihale aktif edildi.", "ok");
            });
            return;
        }
        if (action === "delete-auction") {
            if (!confirm(`"${auction.lot_no}" nolu ihaleyi silmek istiyor musunuz?`))
                return;
            await safeAction(btn, async () => {
                await apiFetch(`/api/admin/auctions/${encodeURIComponent(auctionId)}`, { method: "DELETE" });
                await loadAuctions();
                renderAuctions();
                renderStats();
                setStatus("Ihale silindi.", "ok");
            });
        }
    });
}
async function loadUsers() {
    const data = await apiFetch("/api/admin/users");
    state.users = Array.isArray(data.items) ? data.items : [];
}
async function loadCatalog() {
    const data = await apiFetch("/api/admin/catalog");
    state.groups = Array.isArray(data.groups) ? data.groups : [];
    state.categories = Array.isArray(data.categories) ? data.categories : [];
}
async function loadAuctions() {
    const data = await apiFetch("/api/admin/auctions");
    state.auctions = Array.isArray(data.items) ? data.items : [];
}
function renderAll() {
    renderStats();
    renderTabs();
    renderUsers();
    renderCatalog();
    renderAuctions();
    renderMembershipPlans();
    renderSettings();
    syncVehicleConditionLayoutControls();
    refreshAuctionLocationSelects(String(elements.auctionCityInput.value || "").trim());
    refreshAuctionVehicleSelects(String(elements.auctionVehicleBrandInput.value || "").trim(), String(elements.auctionVehicleModelInput.value || "").trim());
    if (!String(elements.auctionIdInput.value || "").trim()) {
        resetAuctionForm();
    }
    updateFormHeadings();
}
function renderTabs() {
    const buttons = Array.from(elements.tabs.querySelectorAll("button[data-tab]"));
    const permissions = state.currentUser?.permissions || {};
    const allowed = {
        users: permissions["users.view"] === true,
        catalog: permissions["catalog.manage"] === true,
        auctions: permissions["auctions.create"] === true || permissions["auctions.edit"] === true ||
            permissions["auctions.close"] === true || permissions["auctions.delete"] === true ||
            permissions["auctions.bids.view"] === true || permissions["auctions.layout"] === true,
        "membership-plans": permissions["settings.manage"] === true,
        content: permissions["settings.manage"] === true,
        reports: permissions["reports.view"] === true || permissions["data.export"] === true,
        settings: permissions["settings.manage"] === true,
        logs: state.currentUser?.role === ROLE_ADMIN,
    };
    const hasAllowedSection = buttons.some((button) => allowed[String(button.dataset.tab || "")]);
    byId("sideTitle").classList.toggle("hide", !hasAllowedSection);
    elements.tabs.classList.toggle("hide", !hasAllowedSection);
    if (!allowed[state.activeTab]) {
        state.activeTab = buttons.find((button) => allowed[String(button.dataset.tab || "")])?.dataset.tab || "";
    }
    for (const button of buttons) {
        const tab = String(button.dataset.tab || "");
        button.classList.toggle("hide", !allowed[tab]);
        button.classList.toggle("active", tab === state.activeTab);
    }
    byId("noAdminSections").classList.toggle("hide", !!state.activeTab);
    elements.openAuctionFormBtn.classList.toggle("hide", permissions["auctions.create"] !== true);
    elements.auctionStatusInput.disabled = permissions["auctions.close"] !== true;
    document.querySelector(".conditionLayoutTools")?.classList.toggle("hide", permissions["auctions.layout"] !== true);
    elements.panelUsers.classList.toggle("hide", state.activeTab !== "users");
    elements.panelCatalog.classList.toggle("hide", state.activeTab !== "catalog");
    elements.panelAuctions.classList.toggle("hide", state.activeTab !== "auctions");
    elements.panelReports.classList.toggle("hide", state.activeTab !== "reports");
    const showingContent = state.activeTab === "content";
    elements.panelContent.classList.toggle("hide", !showingContent);
    if (showingContent)
        loadContentSettings();
    elements.panelMembershipPlans.classList.toggle("hide", state.activeTab !== "membership-plans");
    elements.panelSettings.classList.toggle("hide", state.activeTab !== "settings");
    elements.panelLogs.classList.toggle("hide", state.activeTab !== "logs");
    if (state.activeTab === "reports")
        loadAdminSummary();
    if (state.activeTab === "logs")
        loadAdminAuditLogs();
    if (state.activeTab !== "auctions") {
        hideAuctionForm();
    }
}
async function loadAdminSummary() {
    const target = byId("reportSummary");
    const exportBtn = byId("exportSummaryBtn");
    exportBtn.hidden = true;
    try {
        const data = await apiFetch("/api/admin/reports/summary");
        const summary = data.summary || {};
        const rows = [["Kullanıcı", summary.users], ["İhale", summary.auctions],
            ["Aktif ihale", summary.activeAuctions], ["Teklif", summary.bids]];
        target.innerHTML = rows.map(([label, count]) => `<div>${label}: ${Number(count || 0)}</div>`).join("");
        if (state.currentUser?.permissions?.["data.export"]) {
            exportBtn.hidden = false;
            exportBtn.onclick = () => {
                const csv = "\uFEFF" + rows.map(([label, count]) => `"${label}";${Number(count || 0)}`).join("\n");
                const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
                const link = document.createElement("a");
                link.href = url;
                link.download = "ozet-rapor.csv";
                link.click();
                URL.revokeObjectURL(url);
            };
        }
    }
    catch (error) {
        target.textContent = error.message || "Rapor yüklenemedi.";
    }
}
const activityLabels = {
    "auth.register": "Üyelik başvurusu", "auth.login": "Giriş", "auth.logout": "Çıkış", "profile.update": "Profil güncelleme",
    "bid.place": "Teklif verme", "bid.auto": "Otomatik teklif", "bid.retract": "Teklif geri çekme",
    "auto_bid.enable": "Otomatik teklif açma", "auto_bid.disable": "Otomatik teklif kapatma",
    "favorite.add": "Favoriye ekleme", "favorite.remove": "Favoriden çıkarma",
    "auction.create": "İhale oluşturma", "auction.update": "İhale düzenleme",
    "auction.delete": "İhale silme", "auction.status": "İhale durumu"
};
let activityRequest = 0;
let activityBound = false;
function activityDayLabel(day) {
    const date = new Date(day + "T12:00:00Z");
    const weekday = new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", weekday: "long" }).format(date);
    return day.split("-").reverse().join(".") + " " + weekday.charAt(0).toLocaleUpperCase("tr-TR") + weekday.slice(1);
}
function activityTable(items) {
    if (!items.length)
        return '<p class="activityEmpty">Bu gün için kayıt yok.</p>';
    return '<div class="tableWrap"><table><thead><tr><th>Tarih</th><th>Kullanıcı</th><th>İşlem</th><th>Sonuç</th><th>Ayrıntı</th></tr></thead><tbody>' +
        items.map((x) => '<tr><td>' + escapeHtml(formatDate(x.created_at)) + '</td><td>' + escapeHtml(x.actor_name || "Bilinmiyor / silinmiş") +
            '</td><td>' + escapeHtml(activityLabels[x.action] || x.action) + '</td><td>' + (x.result === "failed" ? "Başarısız" : "Başarılı") +
            '</td><td><details><summary>Görüntüle</summary>' + escapeHtml(x.reference || "Ek bilgi yok") + '<br>' + escapeHtml(x.action) + '</details></td></tr>').join("") +
        '</tbody></table></div>';
}
async function fillActivityDay(target, day, params, page = 0) {
    const q = new URLSearchParams(params);
    q.set("from", day);
    q.set("to", day);
    q.set("page", String(page));
    target.textContent = "Yükleniyor...";
    try {
        const data = await apiFetch("/api/admin/activity?" + q.toString());
        target.innerHTML = activityTable(data.items || []) + (page > 0 || data.hasMore
            ? '<div class="activityPager"><button class="miniBtn" data-prev>Önceki</button><span>' + (page + 1) + '</span><button class="miniBtn" data-next>Sonraki</button></div>' : "");
        const prev = target.querySelector("[data-prev]");
        const next = target.querySelector("[data-next]");
        if (prev) {
            prev.disabled = page === 0;
            prev.onclick = () => fillActivityDay(target, day, params, page - 1);
        }
        if (next) {
            next.disabled = !data.hasMore;
            next.onclick = () => fillActivityDay(target, day, params, page + 1);
        }
    }
    catch (error) {
        target.textContent = error.message || "Kayıtlar yüklenemedi.";
    }
}
function activityScopeParams(scope) {
    const params = new URLSearchParams();
    new FormData(byId("activityFilters")).forEach((value, key) => params.set(key, String(value)));
    params.set("scope", scope);
    return params;
}
function renderActivityScope(target, scope, today, params) {
    let page = 0;
    const days = document.createElement("div");
    days.className = "activityDays";
    const current = document.createElement("section");
    current.className = "activityDay";
    current.innerHTML = '<h4>Bugün · ' + escapeHtml(activityDayLabel(today)) + '</h4><div class="activityDayBody"></div>';
    const body = current.querySelector(".activityDayBody");
    const from = params.get("from"), to = params.get("to");
    if ((!from || from <= today) && (!to || to >= today)) {
        days.appendChild(current);
        fillActivityDay(body, today, params);
    }
    target.appendChild(days);
    const more = document.createElement("button");
    more.type = "button";
    more.className = "miniBtn hide";
    more.textContent = "Daha eski günler";
    target.appendChild(more);
    const loadDays = async () => {
        more.disabled = true;
        const q = new URLSearchParams(params);
        q.set("page", String(page));
        try {
            const data = await apiFetch("/api/admin/activity/days?" + q.toString());
            if (!days.isConnected)
                return;
            for (const entry of data.days || []) {
                const details = document.createElement("details");
                details.className = "activityDay";
                details.innerHTML = '<summary>' + escapeHtml(activityDayLabel(entry.day)) + ' <span>(' + Number(entry.count) + ' kayıt)</span></summary><div class="activityDayBody"></div>';
                let loaded = false;
                details.addEventListener("toggle", () => {
                    if (details.open && !loaded) {
                        loaded = true;
                        fillActivityDay(details.querySelector(".activityDayBody"), entry.day, params);
                    }
                });
                days.appendChild(details);
            }
            if (!days.childElementCount)
                days.textContent = "Seçiminize uygun kayıt yok.";
            page++;
            more.classList.toggle("hide", !data.hasMore);
        }
        catch (error) {
            more.textContent = "Tekrar dene";
            more.classList.remove("hide");
        }
        finally {
            more.disabled = false;
        }
    };
    more.onclick = loadDays;
    if (scope === "superadmin") {
        // Load only when the section is expanded.
        const parent = target.closest("details");
        let started = false;
        parent?.addEventListener("toggle", () => {
            if (parent.open && !started) {
                started = true;
                loadDays();
            }
        });
    }
    else
        loadDays();
}
async function loadAdminAuditLogs() {
    const target = byId("auditLogList");
    const form = byId("activityFilters");
    if (!activityBound) {
        activityBound = true;
        form.addEventListener("submit", (e) => { e.preventDefault(); loadAdminAuditLogs(); });
        byId("activityRefresh").addEventListener("click", () => loadAdminAuditLogs());
    }
    const request = ++activityRequest;
    target.textContent = "Yükleniyor...";
    try {
        const summary = await apiFetch("/api/admin/activity?scope=users");
        if (request !== activityRequest)
            return;
        for (const key of ["logins", "failed", "bids", "auctions"])
            byId("activity-" + key).textContent = String(summary.stats?.[key] || 0);
        const actions = byId("activityAction");
        const actors = byId("activityActor");
        const av = actions.value, uv = actors.value;
        actions.innerHTML = '<option value="">Tüm işlemler</option>' + (summary.actions || []).map((x) => '<option value="' + escapeHtml(x.action) + '">' + escapeHtml(activityLabels[x.action] || x.action) + '</option>').join("");
        actors.innerHTML = '<option value="">Tüm kullanıcılar</option>' + (summary.actors || []).map((x) => '<option value="' + escapeHtml(x.id) + '">' + escapeHtml(x.name || x.id) + '</option>').join("");
        actions.value = av;
        actors.value = uv;
        const today = new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 10);
        target.innerHTML = '<section><h3>Kullanıcı Aktiviteleri</h3><div id="userActivityScope"></div></section>' +
            '<details class="activityDay"><summary>Superadmin Aktiviteleri</summary><div class="activityDayBody" id="adminActivityScope"></div></details>';
        renderActivityScope(byId("userActivityScope"), "users", today, activityScopeParams("users"));
        renderActivityScope(byId("adminActivityScope"), "superadmin", today, activityScopeParams("superadmin"));
    }
    catch (error) {
        if (request === activityRequest)
            target.textContent = error.message || "Kayıtlar yüklenemedi.";
    }
}
function renderStats() {
    const totalUsers = state.users.length;
    const managerCount = state.users.filter((x) => x.role === ROLE_ADMIN || x.role === ROLE_MANAGER).length;
    const disabledUsers = state.users.filter((x) => x.isDisabled === true).length;
    const pendingUsers = state.users.filter((x) => x.status === "pending").length;
    elements.statTotalUsers.textContent = String(totalUsers);
    elements.statManagers.textContent = String(managerCount);
    elements.statDisabledUsers.textContent = String(disabledUsers);
    if (elements.statPendingUsers)
        elements.statPendingUsers.textContent = String(pendingUsers);
    elements.statGroups.textContent = String(state.groups.length);
    elements.statCategories.textContent = String(state.categories.length);
    elements.statAuctions.textContent = String(state.auctions.length);
}
function renderUsers() {
    const isSuperAdmin = state.currentUser?.role === ROLE_ADMIN;
    const openAssistantBtn = byId("openAssistantFormBtn");
    const userListView = byId("userListView");
    const userDetailView = byId("userDetailView");
    openAssistantBtn?.classList.toggle("hide", !isSuperAdmin);
    const users = filterUsers(state.users, state.query);
    const selectedUserId = String(state.selectedUserId || "");
    const selected = users.find((user) => String(user.id || "") === selectedUserId) || null;
    const showDetail = state.userDetailOpen === true && !!selected;
    if (state.userDetailOpen && !selected) {
        state.userDetailOpen = false;
    }
    if (!showDetail) {
        userListView?.classList.remove("hide");
        userDetailView?.classList.add("hide");
        elements.userDetail.innerHTML = "";
        elements.userList.innerHTML = users.length
            ? users.map((user) => renderUserListItem(user)).join("")
            : '<tr><td colspan="5" class="userTableEmpty">Filtreye uygun kullanıcı bulunamadı.</td></tr>';
        return;
    }
    userListView?.classList.add("hide");
    userDetailView?.classList.remove("hide");
    elements.userDetail.innerHTML = renderUserDetail(selected);
    loadUserMembershipInfo(String(selected.id || ""));
}
function renderUserListItem(user) {
    const role = normalizeRole(user.role);
    const isPending = user.status === "pending";
    const statusText = isPending ? "Onay Bekliyor" : user.isDisabled ? "Pasif" : "Aktif";
    const statusClass = isPending ? "warn" : user.isDisabled ? "danger" : "ok";
    return `
    <tr class="userTableRow">
      <td class="userNameCell">
        <button type="button" class="userNameLink" data-action="open-user" data-user-id="${escapeHtml(user.id || "")}">${escapeHtml(user.name || "İsimsiz")}</button>
      </td>
      <td class="userEmailCell">${escapeHtml(user.email || "-")}</td>
      <td><span class="badge role-${role}">${userRoleLabel(role)}</span></td>
      <td><span class="badge ${statusClass}">${statusText}</span></td>
      <td class="userDateCell">${formatDate(user.createdAt)}</td>
    </tr>
  `;
}
function renderUserDetail(user) {
    const permissions = user.permissions || {};
    const role = normalizeRole(user.role);
    const isAdminUser = role === ROLE_ADMIN;
    const isSuperAdmin = state.currentUser?.role === ROLE_ADMIN;
    const canManageTarget = isSuperAdmin || role === ROLE_MEMBER;
    const canBlock = isSuperAdmin || state.currentUser?.permissions?.["users.block"] === true;
    const canRevoke = isSuperAdmin || state.currentUser?.permissions?.["users.sessions.revoke"] === true;
    const roleBadgeClass = `role-${role}`;
    const isPending = user.status === "pending";
    const statusBadge = isPending
        ? '<span class="badge warn">Onay Bekliyor</span>'
        : user.isDisabled
            ? '<span class="badge danger">Pasif</span>'
            : '<span class="badge ok">Aktif</span>';
    const verifiedBadge = user.emailVerified
        ? '<span class="badge ok">E-posta Onayli</span>'
        : '<span class="badge danger">E-posta Onaysiz</span>';
    const statusBtnClass = user.isDisabled ? "miniBtn success" : user.status === "pending" ? "" : "miniBtn danger";
    const statusBtnText = user.isDisabled ? "Aktif Et" : "Pasife Al";
    const permissionRows = state.permissionDefs
        .filter((perm) => perm.key !== "users.permissions")
        .map((perm) => {
        const enabled = permissions[perm.key] === true;
        const editable = isSuperAdmin && role === ROLE_MANAGER;
        const stateLabel = isAdminUser ? "Sabit" : enabled ? "Açık" : "Kapalı";
        return `
        <div class="permissionRow">
          <div class="permissionInfo">
            <div class="permissionLabel">${escapeHtml(perm.label)}</div>
            <div class="permissionMeta">${stateLabel}</div>
          </div>
          <label class="switch ${!editable ? "locked" : ""}">
            <input class="switchInput" type="checkbox" data-action="toggle-permission" data-user-id="${escapeHtml(user.id)}" data-permission-key="${escapeHtml(perm.key)}" ${enabled ? "checked" : ""} ${!editable ? "disabled" : ""}>
            <span class="switchTrack"><span class="switchThumb"></span></span>
          </label>
        </div>
      `;
    })
        .join("");
    return `
    <div class="userDetailHead">
      <div>
        <div class="nameLine">${escapeHtml(user.name || "Isimsiz")} ${statusBadge} ${verifiedBadge}</div>
        <div class="userEmail">${escapeHtml(user.email || "-")}</div>
        <div class="metaLine">ID: ${escapeHtml(user.id || "-")} | Kayit: ${formatDate(user.createdAt)}</div>
      </div>
      <div class="badges">
        <span class="badge ${roleBadgeClass}">${userRoleLabel(role)}</span>
        <span class="badge">${user.accountType === "ticari" ? "Ticari" : "Bireysel"}</span>
        <select class="roleSelect" data-action="change-role" data-user-id="${escapeHtml(user.id)}" ${!isSuperAdmin || String(user.id) === String(state.currentUser?.id || "") ? "disabled" : ""}>
          <option value="member" ${role === ROLE_MEMBER ? "selected" : ""}>Standart kullanıcı</option>
          <option value="manager" ${role === ROLE_MANAGER ? "selected" : ""}>Yardımcı yönetici</option>
          <option value="admin" ${role === ROLE_ADMIN ? "selected" : ""}>Süper yönetici</option>
        </select>
      </div>
    </div>
    ${canManageTarget ? `<div class="actionBar">
      ${isPending && canBlock
        ? `<button class="miniBtn success" data-action="approve-user" data-user-id="${escapeHtml(user.id)}">Onayla</button>
             <button class="miniBtn danger" data-action="reject-user" data-user-id="${escapeHtml(user.id)}">Reddet</button>`
        : ""}
      ${canBlock ? `<button class="${statusBtnClass}" data-action="toggle-status" data-user-id="${escapeHtml(user.id)}" data-disabled="${user.isDisabled ? "true" : "false"}" ${isPending ? 'style="display:none"' : ""}>${statusBtnText}</button>` : ""}
      ${canRevoke ? `<button class="miniBtn" data-action="revoke-sessions" data-user-id="${escapeHtml(user.id)}">Oturumları Sonlandır</button>` : ""}
      ${state.currentUser?.role === ROLE_ADMIN && !isAdminUser ? `<button class="miniBtn danger" data-action="delete-user" data-user-id="${escapeHtml(user.id)}">Kullanici Sil</button>` : ""}
    </div>` : ""}
    <div class="userSection">
      <h4 class="sectionTitle">Yetkiler</h4>
      ${role === ROLE_MEMBER ? '<p class="assistantHint">Yetkileri düzenlemek için rolü Yardımcı yönetici olarak seçin.</p>' : ""}
      <div class="permissionList">${permissionRows}</div>
    </div>
    <div class="userSection">
      <h4 class="sectionTitle">Üyelik Bilgisi</h4>
      <div id="userMembershipInfo" data-user-id="${escapeHtml(user.id)}">Yükleniyor...</div>
    </div>
    ${isSuperAdmin ? `<div class="userSection">
      <h4 class="sectionTitle">Şifre İşlemleri</h4>
      <form class="passwordForm" data-action="change-password" data-user-id="${escapeHtml(user.id)}">
        <div class="passwordGrid">
          <input type="password" name="newPassword" minlength="8" autocomplete="new-password" placeholder="Yeni sifre (min 8)">
          <input type="password" name="confirmPassword" minlength="8" autocomplete="new-password" placeholder="Yeni sifre (tekrar)">
        </div>
        <div class="passwordActions">
          <button class="miniBtn success" type="submit">Sifreyi Degistir</button>
          <span class="passwordHint">Kayit sonrasi kullanicinin aktif oturumlari kapatilir.</span>
        </div>
      </form>
    </div>` : ""}
  `;
}
function userRoleLabel(role) {
    if (role === ROLE_ADMIN)
        return "Süper yönetici";
    if (role === ROLE_MANAGER)
        return "Yardımcı yönetici";
    return "Standart kullanıcı";
}
async function loadUserMembershipInfo(userId) {
    const container = document.getElementById("userMembershipInfo");
    if (!container || container.dataset.userId !== userId)
        return;
    const isSuperAdmin = state.currentUser?.role === ROLE_ADMIN;
    if (isSuperAdmin && stateMembershipPlans.length < 1) {
        await loadMembershipPlans();
    }
    try {
        const data = await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}/memberships`);
        const items = Array.isArray(data.items) ? data.items : [];
        if (!isSuperAdmin) {
            container.innerHTML = items.length ? items.map((item) => `<div class="membershipRow">${escapeHtml(item.plan_name)} | ${formatDate(item.expires_at)}</div>`).join("") : "Üyelik bulunmuyor.";
            return;
        }
        if (items.length < 1) {
            container.innerHTML = `
        <div class="noMembership">Üyelik bulunmuyor.</div>
        <div class="assignMembershipForm">
          <select id="assignPlanSelect">
            <option value="">Paket seçin</option>
            ${stateMembershipPlans.filter((p) => p.is_active === 1).map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`).join("")}
          </select>
          <button class="miniBtn success" id="assignMembershipBtn" data-user-id="${escapeHtml(userId)}">Üyelik Ata</button>
        </div>
      `;
            const assignBtn2 = document.getElementById("assignMembershipBtn");
            if (assignBtn2) {
                assignBtn2.addEventListener("click", async () => {
                    const select = document.getElementById("assignPlanSelect");
                    if (!select || !select.value) {
                        setStatus("Lütfen bir paket seçin.", "error");
                        return;
                    }
                    await safeAction(assignBtn2, async () => {
                        const result = await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}/memberships`, {
                            method: "POST",
                            body: { planId: select.value },
                        });
                        setStatus(result.message || "Üyelik atandı.", "ok");
                        await loadUserMembershipInfo(userId);
                    });
                });
            }
            return;
        }
        const activeItem = items.find((m) => m.status === "active");
        container.innerHTML = `
      ${items.map((m) => `
        <div class="membershipRow ${m.status === "active" ? "active" : ""}">
          <span class="planBadge">${escapeHtml(m.plan_name)}</span>
          <span class="planDate">${formatDate(m.starts_at)} - ${formatDate(m.expires_at)}</span>
          <span class="badge ${m.status === "active" ? "ok" : "danger"}">${m.status === "active" ? "Aktif" : m.status === "expired" ? "Süresi Dolmuş" : "İptal"}</span>
          ${m.status === "active" ? `<button class="miniBtn danger" data-action="revoke-membership" data-membership-id="${escapeHtml(m.id)}">İptal Et</button>` : ""}
        </div>
      `).join("")}
      ${!activeItem ? `
        <div class="assignMembershipForm">
          <select id="assignPlanSelect">
            <option value="">Paket seçin</option>
            ${stateMembershipPlans.filter((p) => p.is_active === 1).map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`).join("")}
          </select>
          <button class="miniBtn success" id="assignMembershipBtn" data-user-id="${escapeHtml(userId)}">Üyelik Ata</button>
        </div>
      ` : ""}
    `;
        const assignBtn2 = document.getElementById("assignMembershipBtn");
        if (assignBtn2) {
            assignBtn2.addEventListener("click", async () => {
                const select = document.getElementById("assignPlanSelect");
                if (!select || !select.value) {
                    setStatus("Lütfen bir paket seçin.", "error");
                    return;
                }
                await safeAction(assignBtn2, async () => {
                    const result = await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}/memberships`, {
                        method: "POST",
                        body: { planId: select.value },
                    });
                    setStatus(result.message || "Üyelik atandı.", "ok");
                    await loadUserMembershipInfo(userId);
                });
            });
        }
        const revokeBtns = container.querySelectorAll("button[data-action='revoke-membership']");
        revokeBtns.forEach((btn) => {
            btn.addEventListener("click", async () => {
                const membershipId = String(btn.dataset.membershipId || "");
                if (!confirm("Üyeliği iptal etmek istediğinize emin misiniz?"))
                    return;
                await safeAction(btn, async () => {
                    const result = await apiFetch(`/api/admin/memberships/${encodeURIComponent(membershipId)}/revoke`, { method: "POST" });
                    setStatus(result.message || "Üyelik iptal edildi.", "ok");
                    await loadUserMembershipInfo(userId);
                });
            });
        });
    }
    catch (error) {
        container.innerHTML = `<div class="emptyState">${escapeHtml(error.message || "Yüklenemedi.")}</div>`;
    }
}
function renderCatalog() {
    fillGroupSelect(elements.categoryGroupSelect, true);
    if (!String(elements.categoryGroupSelect.value || "").trim()) {
        const firstActiveGroup = state.groups.find((x) => Number(x.is_active || 0) === 1) || state.groups[0] || null;
        if (firstActiveGroup) {
            elements.categoryGroupSelect.value = String(firstActiveGroup.id || "");
        }
    }
    fillGroupSelect(elements.auctionGroupSelect, false);
    ensureAuctionSelectionDefaults();
    fillAuctionCategorySelect();
    const q = String(state.catalogQuery || "").trim().toLowerCase();
    const groupNameById = new Map(state.groups.map((g) => [g.id, g.name]));
    const orderedGroups = getOrderedGroups();
    const orderedGroupIndex = new Map(orderedGroups.map((group, index) => [String(group.id || ""), index]));
    const orderedCategories = getOrderedCategories();
    const orderedCategoryIndex = new Map(orderedCategories.map((category, index) => [String(category.id || ""), index]));
    const groups = state.groups.filter((group) => {
        if (!q)
            return true;
        return String(group.name || "").toLowerCase().includes(q);
    });
    const selectedGroupId = String(elements.categoryGroupSelect.value || "").trim();
    const categories = state.categories.filter((category) => {
        if (selectedGroupId && String(category.group_id || "") !== selectedGroupId)
            return false;
        if (!q)
            return true;
        const categoryName = String(category.name || "").toLowerCase();
        const groupName = String(groupNameById.get(category.group_id) || "").toLowerCase();
        return categoryName.includes(q) || groupName.includes(q);
    });
    if (groups.length < 1) {
        elements.groupRows.innerHTML = '<tr><td colspan="3"><div class="emptyState">Filtreye uygun urun grubu bulunamadi.</div></td></tr>';
    }
    else {
        elements.groupRows.innerHTML = groups
            .map((group) => {
            const active = Number(group.is_active || 0) === 1;
            const groupIndex = Number(orderedGroupIndex.get(String(group.id || "")));
            const isFirst = !Number.isFinite(groupIndex) || groupIndex <= 0;
            const isLast = !Number.isFinite(groupIndex) || groupIndex >= orderedGroups.length - 1;
            return `
        <tr>
          <td>${escapeHtml(group.name || "-")}<div class="metaLine">Sira: ${Number(group.sort_order || 0)}</div></td>
          <td><span class="pill ${active ? "ok" : "danger"}">${active ? "Aktif" : "Pasif"}</span></td>
          <td>
            <div class="rowActions auctionRowActions">
              <button class="miniBtn iconBtn" data-action="move-group-up" data-id="${escapeHtml(group.id)}" title="Yukari tasi" ${isFirst ? "disabled" : ""}><i class="fas fa-arrow-up"></i></button>
              <button class="miniBtn iconBtn" data-action="move-group-down" data-id="${escapeHtml(group.id)}" title="Asagi tasi" ${isLast ? "disabled" : ""}><i class="fas fa-arrow-down"></i></button>
              <button class="miniBtn" data-action="rename-group" data-id="${escapeHtml(group.id)}">Adi Duzenle</button>
              <button class="miniBtn" data-action="toggle-group" data-id="${escapeHtml(group.id)}">${active ? "Pasif Et" : "Aktif Et"}</button>
              <button class="miniBtn danger" data-action="delete-group" data-id="${escapeHtml(group.id)}">Sil</button>
            </div>
          </td>
        </tr>
      `;
        })
            .join("");
    }
    if (categories.length < 1) {
        elements.categoryRows.innerHTML =
            '<tr><td colspan="4"><div class="emptyState">Filtreye uygun kategori bulunamadi.</div></td></tr>';
    }
    else {
        elements.categoryRows.innerHTML = categories
            .map((category) => {
            const active = Number(category.is_active || 0) === 1;
            const categoryIndex = Number(orderedCategoryIndex.get(String(category.id || "")));
            const isFirst = !Number.isFinite(categoryIndex) || categoryIndex <= 0;
            const isLast = !Number.isFinite(categoryIndex) || categoryIndex >= orderedCategories.length - 1;
            return `
          <tr>
            <td>${escapeHtml(category.name || "-")}<div class="metaLine">Sira: ${Number(category.sort_order || 0)}</div></td>
            <td>${escapeHtml(groupNameById.get(category.group_id) || "-")}</td>
            <td><span class="pill ${active ? "ok" : "danger"}">${active ? "Aktif" : "Pasif"}</span></td>
            <td>
              <div class="rowActions">
                <button class="miniBtn iconBtn" data-action="move-category-up" data-id="${escapeHtml(category.id)}" title="Yukari tasi" ${isFirst ? "disabled" : ""}><i class="fas fa-arrow-up"></i></button>
                <button class="miniBtn iconBtn" data-action="move-category-down" data-id="${escapeHtml(category.id)}" title="Asagi tasi" ${isLast ? "disabled" : ""}><i class="fas fa-arrow-down"></i></button>
                <button class="miniBtn" data-action="rename-category" data-id="${escapeHtml(category.id)}">Adi Duzenle</button>
                <button class="miniBtn" data-action="toggle-category" data-id="${escapeHtml(category.id)}">${active ? "Pasif Et" : "Aktif Et"}</button>
                <button class="miniBtn danger" data-action="delete-category" data-id="${escapeHtml(category.id)}">Sil</button>
              </div>
            </td>
          </tr>
        `;
        })
            .join("");
    }
}
function renderSettings() {
    if (!elements.filterOrderForm)
        return;
    const normalized = normalizeFilterOrderingPayload(state.filterOrdering);
    const selected = normalized.order || {};
    const options = normalized.options || {};
    setTextControlValue(elements.filterOrderGroups, formatOrderListForEditor(selected.productGroups?.length > 0 ? selected.productGroups : options.productGroups));
    setTextControlValue(elements.filterOrderCategories, formatOrderListForEditor(selected.categories?.length > 0 ? selected.categories : options.categories));
    setTextControlValue(elements.filterOrderCities, formatOrderListForEditor(selected.cities?.length > 0 ? selected.cities : options.cities));
    setTextControlValue(elements.filterOrderDistricts, formatOrderListForEditor(selected.districts?.length > 0 ? selected.districts : options.districts));
    setTextControlValue(elements.filterOrderNeighborhoods, formatOrderListForEditor(selected.neighborhoods?.length > 0 ? selected.neighborhoods : options.neighborhoods));
    renderMembershipPlans();
}
let stateMembershipPlans = [];
let stateContentSettings = {};
let statePageContent = {};
let stateContentSelectedGroup = null;
const CONTENT_TREE = [
    { key: "seo", label: "SEO", fields: [
            { key: "meta_title", label: "Sayfa Başlığı" },
            { key: "meta_description", label: "Meta Açıklaması" },
        ] },
    { key: "hero", label: "Hero Bölümü", fields: [
            { key: "hero_title", label: "Başlık" },
            { key: "hero_desc", label: "Alt Metin", type: "textarea", rows: 2 },
            { key: "hero_btn", label: "Buton Metni" },
            { key: "stat1_label", label: "İstatistik 1" },
            { key: "stat2_label", label: "İstatistik 2" },
            { key: "stat3_label", label: "İstatistik 3" },
        ] },
    { key: "auctions", label: "Açık Artırmalar", fields: [
            { key: "auctions_title", label: "Başlık" },
            { key: "auctions_desc", label: "Açıklama", type: "textarea", rows: 2 },
            { key: "auctions_schedule", label: "Takvim Metni" },
        ] },
    { key: "how", label: "Nasıl Çalışır?", fields: [
            { key: "how_title", label: "Başlık" },
            { key: "how_desc", label: "Açıklama" },
            { key: "step1_title", label: "Adım 1 Başlık" },
            { key: "step1_desc", label: "Adım 1 Açıklama" },
            { key: "step2_title", label: "Adım 2 Başlık" },
            { key: "step2_desc", label: "Adım 2 Açıklama" },
            { key: "step3_title", label: "Adım 3 Başlık" },
            { key: "step3_desc", label: "Adım 3 Açıklama" },
            { key: "step4_title", label: "Adım 4 Başlık" },
            { key: "step4_desc", label: "Adım 4 Açıklama" },
        ] },
    { key: "listings", label: "Yeni Eklenen Araçlar", fields: [
            { key: "listings_title", label: "Başlık" },
            { key: "listings_desc", label: "Açıklama" },
        ] },
    { key: "logo", label: "Logo", fields: [
            { key: "logo_title", label: "Logo Başlık" },
            { key: "logo_subtitle", label: "Logo Alt Başlık" },
        ] },
    { key: "footer_company", label: "Footer - Şirket", fields: [
            { key: "footer_desc", label: "Şirket Açıklaması", type: "textarea", rows: 2 },
            { key: "footer_email", label: "E-posta" },
            { key: "footer_phone", label: "Telefon" },
            { key: "footer_address", label: "Adres" },
            { key: "footer_copyright", label: "Telif Metni" },
            { key: "footer_tagline", label: "Alt Etiket" },
        ] },
    { key: "footer_social", label: "Footer - Sosyal Medya", fields: [
            { key: "social_instagram_url", label: "Instagram URL" },
            { key: "social_linkedin_url", label: "LinkedIn URL" },
            { key: "social_facebook_url", label: "Facebook URL" },
            { key: "social_twitter_url", label: "Twitter/X URL" },
        ] },
    { key: "footer_corporate", label: "Footer - Kurumsal", fields: [
            { key: "footer_corporate_title", label: "Başlık" },
            { key: "footer_link_about_text", label: "Hakkımızda Metin" },
            { key: "footer_link_about_url", label: "Hakkımızda URL" },
            { key: "footer_link_contact_text", label: "İletişim Metin" },
            { key: "footer_link_contact_url", label: "İletişim URL" },
            { key: "footer_link_faq_text", label: "SSS Metin" },
            { key: "footer_link_faq_url", label: "SSS URL" },
        ] },
    { key: "footer_legal", label: "Footer - Yasal", fields: [
            { key: "footer_legal_title", label: "Başlık" },
            { key: "footer_link_kvkk_text", label: "KVKK Metin" },
            { key: "footer_link_kvkk_url", label: "KVKK URL" },
            { key: "footer_link_cookie_text", label: "Çerez Metin" },
            { key: "footer_link_cookie_url", label: "Çerez URL" },
            { key: "footer_link_distance_text", label: "Mesafeli Satış Metin" },
            { key: "footer_link_distance_url", label: "Mesafeli Satış URL" },
            { key: "footer_link_terms_text", label: "Kullanım Koşulları Metin" },
            { key: "footer_link_terms_url", label: "Kullanım Koşulları URL" },
        ] },
];
const PAGE_TREE_ITEMS = [
    { key: "hakkimizda", label: "Hakkımızda" },
    { key: "iletisim", label: "İletişim" },
    { key: "sss", label: "SSS" },
    { key: "kvkk", label: "KVKK" },
    { key: "cerez", label: "Çerez Politikası" },
    { key: "mesafelisatis", label: "Mesafeli Satış" },
    { key: "kullanimkosullari", label: "Kullanım Koşulları" },
];
function bindContentEvents() {
    const tree = document.getElementById("contentTree");
    const editor = document.getElementById("contentEditor");
    if (!tree || !editor)
        return;
    renderContentTree();
    if (stateContentSelectedGroup) {
        renderContentEditor(stateContentSelectedGroup);
    }
}
function renderContentTree() {
    const tree = document.getElementById("contentTree");
    if (!tree)
        return;
    let html = "";
    for (const group of CONTENT_TREE) {
        const active = stateContentSelectedGroup === group.key;
        html += `<div class="contentTreeGroup${active ? " open" : ""}">`;
        html += `<div class="contentTreeGroupTitle${active ? " active" : ""}" data-action="select-group" data-group="${group.key}">`;
        html += `<i class="fas fa-chevron-right"></i> ${group.label}`;
        html += `<span class="badge">${group.fields.length}</span>`;
        html += `</div>`;
        html += `</div>`;
    }
    html += `<div class="contentTreeGroup">`;
    html += `<div class="contentTreeGroupTitle">`;
    html += `<i class="fas fa-chevron-right"></i> Sayfa İçerikleri`;
    html += `<span class="badge">${PAGE_TREE_ITEMS.length}</span>`;
    html += `</div>`;
    html += `<div class="contentTreeLeaf">`;
    for (const page of PAGE_TREE_ITEMS) {
        html += `<button class="contentTreeItem${stateContentSelectedGroup === "pages-" + page.key ? " active" : ""}" data-action="select-page" data-page="${page.key}">${page.label}</button>`;
    }
    html += `</div>`;
    html += `</div>`;
    tree.innerHTML = html;
    tree.querySelectorAll("[data-action='select-group']").forEach(el => {
        el.addEventListener("click", () => {
            stateContentSelectedGroup = el.getAttribute("data-group");
            renderContentTree();
            renderContentEditor(stateContentSelectedGroup);
        });
    });
    tree.querySelectorAll("[data-action='select-page']").forEach(el => {
        el.addEventListener("click", () => {
            stateContentSelectedGroup = "pages-" + el.getAttribute("data-page");
            renderContentTree();
            renderContentEditor(stateContentSelectedGroup);
        });
    });
}
function renderContentEditor(selected) {
    const editor = document.getElementById("contentEditor");
    if (!editor)
        return;
    if (!selected) {
        editor.innerHTML = '<div class="editorPlaceholder">Sol taraftan düzenlemek istediğiniz bölümü seçin.</div>';
        return;
    }
    if (selected.startsWith("pages-")) {
        const pageKey = selected.replace("pages-", "");
        const page = PAGE_TREE_ITEMS.find(p => p.key === pageKey);
        if (!page) {
            editor.innerHTML = "";
            return;
        }
        editor.innerHTML = `
      <h3>${page.label}</h3>
      <form id="pageContentForm">
        <label class="fieldWrap">
          <span>İçerik (HTML)</span>
          <textarea rows="20" id="pageEditor_${pageKey}" style="min-height:300px;font-family:monospace;font-size:13px;line-height:1.5"></textarea>
        </label>
        <button class="miniBtn success" type="submit"><i class="fas fa-save"></i> Kaydet</button>
        <div class="formHint" id="pageContentHint"></div>
      </form>`;
        const textarea = document.getElementById("pageEditor_" + pageKey);
        if (textarea)
            textarea.value = statePageContent[pageKey] || "";
        const form = editor.querySelector("form");
        const btn = form?.querySelector('button[type="submit"]');
        if (form) {
            form.addEventListener("submit", async (e) => {
                e.preventDefault();
                const hint = document.getElementById("pageContentHint");
                if (!textarea || !btn)
                    return;
                await safeAction(btn, async () => {
                    const payload = {};
                    payload[pageKey] = textarea.value;
                    const res = await apiFetch("/api/admin/page-content", { method: "PUT", body: { content: payload } });
                    if (res.ok) {
                        statePageContent[pageKey] = textarea.value;
                        if (hint) {
                            hint.textContent = "Kaydedildi.";
                            hint.className = "formHint success";
                        }
                    }
                    else {
                        if (hint) {
                            hint.textContent = res.error || "Hata.";
                            hint.className = "formHint error";
                        }
                    }
                });
            });
        }
        return;
    }
    const group = CONTENT_TREE.find(g => g.key === selected);
    if (!group) {
        editor.innerHTML = "";
        return;
    }
    let fieldsHtml = "";
    for (const field of group.fields) {
        const val = stateContentSettings[field.key] || "";
        if (field.type === "textarea") {
            fieldsHtml += `<label class="fieldWrap"><span>${field.label}</span><textarea rows="${field.rows || 3}" id="ce_${field.key}">${escapeHtml(val)}</textarea></label>`;
        }
        else {
            fieldsHtml += `<label class="fieldWrap"><span>${field.label}</span><input type="text" id="ce_${field.key}" value="${escapeHtml(val)}"></label>`;
        }
    }
    editor.innerHTML = `
    <h3>${group.label}</h3>
    <form id="contentGroupForm">
      ${fieldsHtml}
      <button class="miniBtn success" type="submit"><i class="fas fa-save"></i> Kaydet</button>
      <div class="formHint" id="contentGroupHint"></div>
    </form>`;
    const form = editor.querySelector("form");
    const btn = form?.querySelector('button[type="submit"]');
    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const hint = document.getElementById("contentGroupHint");
            const payload = {};
            for (const field of group.fields) {
                const el = document.getElementById("ce_" + field.key);
                if (el)
                    payload[field.key] = el.value.trim();
            }
            if (!btn)
                return;
            await safeAction(btn, async () => {
                const res = await apiFetch("/api/admin/content-settings", { method: "PUT", body: { content: payload } });
                if (res.ok) {
                    for (const field of group.fields) {
                        if (payload[field.key] !== undefined)
                            stateContentSettings[field.key] = payload[field.key];
                    }
                    if (hint) {
                        hint.textContent = "Kaydedildi.";
                        hint.className = "formHint success";
                    }
                }
                else {
                    if (hint) {
                        hint.textContent = res.error || "Hata.";
                        hint.className = "formHint error";
                    }
                }
            });
        });
    }
}
async function loadContentSettings() {
    try {
        const [contentRes, pageRes] = await Promise.all([
            apiFetch("/api/admin/content-settings"),
            apiFetch("/api/admin/page-content"),
        ]);
        stateContentSettings = contentRes?.items || {};
        statePageContent = pageRes?.items || {};
    }
    catch {
        // ignore
    }
}
async function loadMembershipPlans() {
    try {
        const data = await apiFetch("/api/admin/membership-plans");
        stateMembershipPlans = Array.isArray(data.items) ? data.items : [];
    }
    catch {
        stateMembershipPlans = [];
    }
    renderMembershipPlans();
    renderMembershipPlansStandalone();
}
function renderMembershipPlans() {
    const target = elements.membershipPlansList;
    if (!target)
        return;
    if (stateMembershipPlans.length < 1) {
        target.innerHTML = '<div class="emptyState">Henüz paket eklenmemiş.</div>';
        return;
    }
    target.innerHTML = stateMembershipPlans
        .map((plan) => {
        const isActive = plan.is_active === 1;
        const features = parsePlanFeatures(plan.features_json);
        const yearlyPrice = plan.duration_days >= 365 ? Number(plan.price) : 0;
        const monthlyPrice = yearlyPrice > 0 ? (yearlyPrice / 12) : 0;
        return `
        <div class="membershipPlanRow" data-plan-id="${escapeHtml(plan.id)}">
          <div class="planInfo">
            <strong>${escapeHtml(plan.name)}</strong>
            <span class="planMeta">${plan.duration_days >= 365 ? `Aylık ${formatMoney(monthlyPrice)} TL / Yıllık ${formatMoney(yearlyPrice)} TL` : `${formatMoney(plan.price)} TL / ${plan.duration_days} gün`}</span>
            <span class="badge ${isActive ? "ok" : "danger"}">${isActive ? "Aktif" : "Pasif"}</span>
            ${features.length > 0 ? `<div class="planFeaturesList">${features.map((f) => `<span class="planFeatureTag">${escapeHtml(f)}</span>`).join("")}</div>` : ""}
          </div>
          <div class="planActions">
            <button class="miniBtn" data-action="edit-plan" data-plan-id="${escapeHtml(plan.id)}">Düzenle</button>
            <button class="miniBtn danger" data-action="delete-plan" data-plan-id="${escapeHtml(plan.id)}">Sil</button>
          </div>
        </div>
      `;
    })
        .join("");
}
function parsePlanFeatures(json) {
    if (Array.isArray(json))
        return json;
    if (typeof json === "string") {
        try {
            const p = JSON.parse(json);
            return Array.isArray(p) ? p : [];
        }
        catch {
            return [];
        }
    }
    return [];
}
function renderMembershipPlansStandalone() {
    const target = document.getElementById("membershipPlansEditor");
    if (!target)
        return;
    const plans = stateMembershipPlans;
    target.innerHTML = `
    <div class="membershipPlansStandalone">
      ${plans.length < 1 ? '<div class="emptyState">Henüz paket eklenmemiş.</div>' : plans.map((plan) => {
        const features = parsePlanFeatures(plan.features_json);
        const isActive = plan.is_active === 1;
        const yearlyPrice = plan.duration_days >= 365 ? Number(plan.price) : 0;
        const monthlyPrice = yearlyPrice > 0 ? (yearlyPrice / 12) : 0;
        const priceDisplay = plan.duration_days >= 365
            ? `Aylık ${formatMoney(monthlyPrice)} TL / Yıllık ${formatMoney(yearlyPrice)} TL`
            : `${formatMoney(plan.price)} TL / ${plan.duration_days} gün`;
        return `
          <form class="planEditorForm" data-plan-id="${escapeHtml(plan.id)}">
            <div class="planEditorHead">
              <strong>${escapeHtml(plan.name)}</strong>
              <span class="badge ${isActive ? "ok" : "danger"}">${isActive ? "Aktif" : "Pasif"}</span>
            </div>
            <div class="planEditorBody">
              <div class="row2">
                <label class="fieldWrap"><span>Paket Adı</span><input type="text" name="name" value="${escapeHtml(plan.name)}" required></label>
                <label class="fieldWrap">
                  <span>Fiyat (TL)</span>
                  <input type="number" name="price" min="0" step="0.01" value="${escapeHtml(String(plan.price))}" required>
                </label>
              </div>
              <div class="row2">
                <label class="fieldWrap"><span>Süre (gün)</span><input type="number" name="durationDays" min="1" value="${escapeHtml(String(plan.duration_days))}" required></label>
                <label class="fieldWrap"><span>Sıralama</span><input type="number" name="sortOrder" value="${escapeHtml(String(plan.sort_order || 0))}"></label>
              </div>
              <label class="fieldWrap"><span>Açıklama</span><input type="text" name="description" value="${escapeHtml(plan.description || "")}"></label>
              <label class="fieldWrap">
                <span>Paket İçeriği (her satıra bir özellik)</span>
                <textarea name="features" rows="4">${escapeHtml(features.join("\n"))}</textarea>
              </label>
              <label class="fieldWrap checkboxWrap">
                <input type="checkbox" name="isActive" ${isActive ? "checked" : ""}> Paket aktif
              </label>
              <div class="row2">
                <button class="miniBtn success" type="submit">Kaydet</button>
                <button class="miniBtn danger" type="button" data-action="delete-plan-standalone" data-plan-id="${escapeHtml(plan.id)}">Paketi Sil</button>
              </div>
              <div class="priceHint">${priceDisplay}</div>
            </div>
          </form>
        `;
    }).join("")}
      <form id="newPlanForm" class="planEditorForm newPlanForm">
        <div class="planEditorHead"><strong>Yeni Paket Ekle</strong></div>
        <div class="planEditorBody">
          <div class="row2">
            <label class="fieldWrap"><span>Paket Adı</span><input type="text" name="name" placeholder="Premium Aylık" required></label>
            <label class="fieldWrap"><span>Fiyat (TL)</span><input type="number" name="price" min="0" step="0.01" placeholder="99.90" required></label>
          </div>
          <div class="row2">
            <label class="fieldWrap"><span>Süre (gün)</span><input type="number" name="durationDays" min="1" placeholder="30" required></label>
            <label class="fieldWrap"><span>Sıralama</span><input type="number" name="sortOrder" placeholder="0"></label>
          </div>
          <label class="fieldWrap"><span>Açıklama</span><input type="text" name="description" placeholder="Kısa açıklama"></label>
          <label class="fieldWrap">
            <span>Paket İçeriği (her satıra bir özellik)</span>
            <textarea name="features" rows="4" placeholder="İhale detay sayfası tam erişim&#10;Ekspertiz raporu görüntüleme"></textarea>
          </label>
          <label class="fieldWrap checkboxWrap">
            <input type="checkbox" name="isActive" checked> Paket aktif
          </label>
          <button class="miniBtn success" type="submit">Paket Ekle</button>
        </div>
      </form>
    </div>
  `;
    target.querySelectorAll(".planEditorForm[data-plan-id]").forEach((form) => {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const f = e.currentTarget;
            const planId = String(f.dataset.planId || "");
            const fd = new FormData(f);
            const featuresRaw = String(fd.get("features") || "");
            const featuresArr = featuresRaw.split("\n").map((s) => s.trim()).filter(Boolean);
            const btn = f.querySelector("button[type='submit']");
            await safeAction(btn, async () => {
                const data = await apiFetch(`/api/admin/membership-plans/${encodeURIComponent(planId)}`, {
                    method: "PUT",
                    body: {
                        name: String(fd.get("name") || "").trim(),
                        price: Number(fd.get("price")) || 0,
                        durationDays: Number(fd.get("durationDays")) || 0,
                        description: String(fd.get("description") || "").trim(),
                        features: featuresArr,
                        sortOrder: Number(fd.get("sortOrder")) || 0,
                        isActive: fd.get("isActive") === "on",
                    },
                });
                setStatus(data.message || "Paket güncellendi.", "ok");
                await loadMembershipPlans();
            });
        });
    });
    target.querySelectorAll("button[data-action='delete-plan-standalone']").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const planId = String(btn.dataset.planId || "");
            if (!confirm("Bu paketi silmek istediğinize emin misiniz?"))
                return;
            await safeAction(btn, async () => {
                const data = await apiFetch(`/api/admin/membership-plans/${encodeURIComponent(planId)}`, { method: "DELETE" });
                setStatus(data.message || "Paket silindi.", "ok");
                await loadMembershipPlans();
            });
        });
    });
    const newForm = document.getElementById("newPlanForm");
    if (newForm) {
        newForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const fd = new FormData(newForm);
            const featuresRaw = String(fd.get("features") || "");
            const featuresArr = featuresRaw.split("\n").map((s) => s.trim()).filter(Boolean);
            const btn = newForm.querySelector("button[type='submit']");
            await safeAction(btn, async () => {
                const data = await apiFetch("/api/admin/membership-plans", {
                    method: "POST",
                    body: {
                        name: String(fd.get("name") || "").trim(),
                        price: Number(fd.get("price")) || 0,
                        durationDays: Number(fd.get("durationDays")) || 0,
                        description: String(fd.get("description") || "").trim(),
                        features: featuresArr,
                        sortOrder: Number(fd.get("sortOrder")) || 0,
                    },
                });
                setStatus(data.message || "Paket eklendi.", "ok");
                await loadMembershipPlans();
            });
        });
    }
}
function fillFilterOrderEditorWithOptions(options) {
    const safeOptions = options || {};
    setTextControlValue(elements.filterOrderGroups, formatOrderListForEditor(safeOptions.productGroups || []));
    setTextControlValue(elements.filterOrderCategories, formatOrderListForEditor(safeOptions.categories || []));
    setTextControlValue(elements.filterOrderCities, formatOrderListForEditor(safeOptions.cities || []));
    setTextControlValue(elements.filterOrderDistricts, formatOrderListForEditor(safeOptions.districts || []));
    setTextControlValue(elements.filterOrderNeighborhoods, formatOrderListForEditor(safeOptions.neighborhoods || []));
}
function compareBySortOrderThenName(a, b) {
    const sortA = Number(a?.sort_order || 0);
    const sortB = Number(b?.sort_order || 0);
    if (sortA !== sortB)
        return sortA - sortB;
    const nameA = String(a?.name || "");
    const nameB = String(b?.name || "");
    const byName = nameA.localeCompare(nameB, "tr");
    if (byName !== 0)
        return byName;
    return String(a?.id || "").localeCompare(String(b?.id || ""), "tr");
}
function getOrderedGroups() {
    return [...(Array.isArray(state.groups) ? state.groups : [])].sort(compareBySortOrderThenName);
}
function getOrderedCategories() {
    return [...(Array.isArray(state.categories) ? state.categories : [])].sort(compareBySortOrderThenName);
}
async function moveGroupSortOrder(groupId, direction) {
    const ordered = getOrderedGroups();
    const fromIndex = ordered.findIndex((row) => String(row.id || "") === String(groupId || ""));
    if (fromIndex < 0)
        return false;
    const targetIndex = fromIndex + direction;
    if (targetIndex < 0 || targetIndex >= ordered.length)
        return false;
    const [moved] = ordered.splice(fromIndex, 1);
    ordered.splice(targetIndex, 0, moved);
    await persistGroupOrder(ordered);
    return true;
}
async function moveCategorySortOrder(categoryId, direction) {
    const ordered = getOrderedCategories();
    const fromIndex = ordered.findIndex((row) => String(row.id || "") === String(categoryId || ""));
    if (fromIndex < 0)
        return false;
    const targetIndex = fromIndex + direction;
    if (targetIndex < 0 || targetIndex >= ordered.length)
        return false;
    const [moved] = ordered.splice(fromIndex, 1);
    ordered.splice(targetIndex, 0, moved);
    await persistCategoryOrder(ordered);
    return true;
}
async function persistGroupOrder(orderedGroups) {
    for (let index = 0; index < orderedGroups.length; index += 1) {
        const groupId = String(orderedGroups[index]?.id || "").trim();
        if (!groupId)
            continue;
        await apiFetch(`/api/admin/product-groups/${encodeURIComponent(groupId)}`, {
            method: "PUT",
            body: { sortOrder: (index + 1) * 10 },
        });
    }
}
async function persistCategoryOrder(orderedCategories) {
    for (let index = 0; index < orderedCategories.length; index += 1) {
        const categoryId = String(orderedCategories[index]?.id || "").trim();
        if (!categoryId)
            continue;
        await apiFetch(`/api/admin/categories/${encodeURIComponent(categoryId)}`, {
            method: "PUT",
            body: { sortOrder: (index + 1) * 10 },
        });
    }
}
function formatOrderListForEditor(values) {
    if (!Array.isArray(values) || values.length < 1)
        return "";
    return values.map((item) => String(item || "").trim()).filter(Boolean).join("\n");
}
function parseOrderListInput(raw) {
    const out = [];
    const seen = new Set();
    for (const part of String(raw || "").split(/\r?\n|,/g)) {
        const value = String(part || "").trim();
        if (!value)
            continue;
        const key = value.toLowerCase();
        if (seen.has(key))
            continue;
        seen.add(key);
        out.push(value);
    }
    return out;
}
function readTextControlValue(control) {
    if (!control || typeof control.value === "undefined")
        return "";
    return String(control.value || "");
}
function setTextControlValue(control, value) {
    if (!control || typeof control.value === "undefined")
        return;
    control.value = String(value || "");
}
function normalizeFilterOrderingPayload(input) {
    const empty = {
        productGroups: [],
        categories: [],
        cities: [],
        districts: [],
        neighborhoods: [],
        districtsByCity: {},
    };
    const payload = input && typeof input === "object" ? input : {};
    const order = payload.order && typeof payload.order === "object" ? payload.order : empty;
    const options = payload.options && typeof payload.options === "object" ? payload.options : empty;
    return {
        order: {
            productGroups: Array.isArray(order.productGroups) ? order.productGroups : [],
            categories: Array.isArray(order.categories) ? order.categories : [],
            cities: Array.isArray(order.cities) ? order.cities : [],
            districts: Array.isArray(order.districts) ? order.districts : [],
            neighborhoods: Array.isArray(order.neighborhoods) ? order.neighborhoods : [],
        },
        options: {
            productGroups: Array.isArray(options.productGroups) ? options.productGroups : [],
            categories: Array.isArray(options.categories) ? options.categories : [],
            cities: Array.isArray(options.cities) ? options.cities : [],
            districts: Array.isArray(options.districts) ? options.districts : [],
            neighborhoods: Array.isArray(options.neighborhoods) ? options.neighborhoods : [],
            districtsByCity: normalizeDistrictsByCityMap(options.districtsByCity),
        },
    };
}
function renderAuctions() {
    fillGroupSelect(elements.auctionGroupSelect, false);
    ensureAuctionSelectionDefaults();
    fillAuctionCategorySelect();
    renderAuctionVehicleSection();
    const q = String(state.auctionQuery || "").trim().toLowerCase();
    const auctions = state.auctions.filter((auction) => {
        if (!q)
            return true;
        const haystack = [
            auction.lot_no,
            auction.title,
            auction.product_group,
            auction.category,
            auction.city,
            auction.district,
            auction.neighborhood,
            auction.vehicle_brand,
            auction.vehicle_model,
            auction.vehicle_model_detail,
            auction.vehicle_chassis_no,
            auction.status,
        ]
            .map((item) => String(item || "").toLowerCase())
            .join(" ");
        return haystack.includes(q);
    });
    if (auctions.length < 1) {
        elements.auctionRows.innerHTML = '<tr><td colspan="8"><div class="emptyState">Kayitli ihale bulunamadi.</div></td></tr>';
        return;
    }
    const auctionPermissions = state.currentUser?.permissions || {};
    const canViewAuctionBids = auctionPermissions["auctions.bids.view"] === true;
    const canEditAuction = auctionPermissions["auctions.edit"] === true;
    const canChangeAuctionStatus = auctionPermissions["auctions.close"] === true;
    elements.auctionRows.innerHTML = auctions
        .map((auction) => {
        const statusKey = String(auction.status || "").toUpperCase();
        const statusClass = statusKey === "ACTIVE" ? "ok" : statusKey === "PASSIVE" ? "warn" : "danger";
        const canToggleActivePassive = canChangeAuctionStatus && (statusKey === "ACTIVE" || statusKey === "PASSIVE");
        const nextStatus = statusKey === "PASSIVE" ? "ACTIVE" : "PASSIVE";
        const nextStatusLabel = statusKey === "PASSIVE" ? "Aktif Et" : "Pasif Et";
        return `
        <tr>
          <td>${escapeHtml(auction.lot_no || "-")}</td>
          <td>${escapeHtml(auction.title || "-")}</td>
          <td>${escapeHtml(`${auction.product_group || "-"} / ${auction.category || "-"}`)}</td>
          <td>${formatMoney(auction.start_price)}</td>
          <td>${formatDate(auction.starts_at)}</td>
          <td>${formatDate(auction.ends_at)}</td>
          <td><span class="pill ${statusClass}">${escapeHtml(formatAuctionStatus(auction.status))}</span></td>
          <td>
            <div class="rowActions auctionRowActions">
              ${canViewAuctionBids
            ? `<button class="miniBtn" data-action="view-auction-bids" data-id="${escapeHtml(auction.id)}">Teklifler</button>`
            : ""}
              ${canToggleActivePassive
            ? `<button class="miniBtn ${statusKey === "PASSIVE" ? "success" : ""}" data-action="toggle-auction-status" data-id="${escapeHtml(auction.id)}" data-next-status="${escapeHtml(nextStatus)}">${nextStatusLabel}</button>`
            : ""}
              ${canEditAuction ? `<button class="miniBtn" data-action="edit-auction" data-id="${escapeHtml(auction.id)}">Düzenle</button>` : ""}
              ${auctionPermissions["auctions.delete"] ? `<button class="miniBtn danger" data-action="delete-auction" data-id="${escapeHtml(auction.id)}">Sil</button>` : ""}
            </div>
          </td>
        </tr>
      `;
    })
        .join("");
}
function fillGroupSelect(select, includeEmpty) {
    const currentValue = String(select.value || "");
    select.innerHTML = "";
    if (includeEmpty) {
        const opt = document.createElement("option");
        opt.value = "";
        opt.textContent = "Urun grubu secin";
        select.appendChild(opt);
    }
    for (const group of state.groups) {
        const option = document.createElement("option");
        option.value = group.id;
        option.textContent = `${group.name}${Number(group.is_active || 0) === 1 ? "" : " (Pasif)"}`;
        select.appendChild(option);
    }
    if (currentValue)
        select.value = currentValue;
}
function fillAuctionCategorySelect() {
    const groupId = String(elements.auctionGroupSelect.value || "");
    const currentValue = String(elements.auctionCategorySelect.value || "");
    elements.auctionCategorySelect.innerHTML = "";
    const emptyOption = document.createElement("option");
    emptyOption.value = "";
    emptyOption.textContent = "Kategori secin";
    elements.auctionCategorySelect.appendChild(emptyOption);
    const rows = state.categories.filter((x) => !groupId || x.group_id === groupId);
    for (const category of rows) {
        const option = document.createElement("option");
        option.value = category.id;
        option.textContent = `${category.name}${Number(category.is_active || 0) === 1 ? "" : " (Pasif)"}`;
        elements.auctionCategorySelect.appendChild(option);
    }
    if (currentValue)
        elements.auctionCategorySelect.value = currentValue;
    if (!elements.auctionCategorySelect.value) {
        const options = Array.from(elements.auctionCategorySelect.options);
        const first = options.find((opt) => String(opt.value || "").trim().length > 0);
        if (first)
            elements.auctionCategorySelect.value = String(first.value || "");
    }
}
function refillSimpleSelect(select, values, placeholder) {
    const currentValue = String(select.value || "");
    select.innerHTML = "";
    const emptyOption = document.createElement("option");
    emptyOption.value = "";
    emptyOption.textContent = placeholder;
    select.appendChild(emptyOption);
    for (const value of values) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        select.appendChild(option);
    }
    if (currentValue)
        select.value = currentValue;
}
function normalizeLooseText(value) {
    return String(value || "")
        .trim()
        .toLocaleLowerCase("tr-TR")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}
function uniqueTextValues(values) {
    const out = [];
    const seen = new Set();
    for (const raw of values || []) {
        const value = String(raw || "").trim();
        if (!value)
            continue;
        const key = normalizeLooseText(value);
        if (seen.has(key))
            continue;
        seen.add(key);
        out.push(value);
    }
    return out;
}
function findMatchingTextValue(values, targetRaw) {
    const target = String(targetRaw || "").trim();
    if (!target)
        return "";
    if (values.includes(target))
        return target;
    const targetKey = normalizeLooseText(target);
    return values.find((value) => normalizeLooseText(value) === targetKey) || "";
}
function normalizeDistrictsByCityMap(rawMap) {
    const out = {};
    if (!rawMap || typeof rawMap !== "object")
        return out;
    for (const [cityRaw, districtsRaw] of Object.entries(rawMap)) {
        const city = String(cityRaw || "").trim();
        if (!city)
            continue;
        out[city] = uniqueTextValues(Array.isArray(districtsRaw) ? districtsRaw : []);
    }
    return out;
}
// Türkiye'nin 81 ili - fallback listesi
const TURKISH_PROVINCES = [
    "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Aksaray", "Amasya", "Ankara", "Antalya", "Ardahan", "Artvin",
    "Aydın", "Balıkesir", "Bartın", "Batman", "Bayburt", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur",
    "Bursa", "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Düzce", "Edirne", "Elazığ", "Erzincan",
    "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane", "Hakkâri", "Hatay", "Iğdır", "Isparta", "İstanbul",
    "İzmir", "Kahramanmaraş", "Karabük", "Karaman", "Kars", "Kastamonu", "Kayseri", "Kırıkkale", "Kırklareli", "Kırşehir",
    "Kilis", "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa", "Mardin", "Mersin", "Muğla", "Muş",
    "Nevşehir", "Niğde", "Ordu", "Osmaniye", "Rize", "Sakarya", "Samsun", "Siirt", "Sinop", "Sivas",
    "Şanlıurfa", "Şırnak", "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Uşak", "Van", "Yalova", "Yozgat", "Zonguldak"
];
function getAuctionCityOptions() {
    const fromOptions = uniqueTextValues(state.filterOrdering?.options?.cities || []);
    const fromAuctions = uniqueTextValues(state.auctions.map((row) => row.city));
    const combined = uniqueTextValues([...TURKISH_PROVINCES, ...fromOptions, ...fromAuctions]);
    if (fromOptions.length) {
        const order = new Map(fromOptions.map((city, index) => [normalizeLooseText(city), index]));
        return combined.sort((a, b) => (order.get(normalizeLooseText(a)) ?? 999) -
            (order.get(normalizeLooseText(b)) ?? 999) || a.localeCompare(b, "tr"));
    }
    return combined.sort((a, b) => a.localeCompare(b, "tr"));
}
function getAuctionDistrictOptionsForCity(cityRaw) {
    const city = String(cityRaw || "").trim();
    if (!city)
        return [];
    const cityKey = normalizeLooseText(city);
    const byCity = normalizeDistrictsByCityMap(state.filterOrdering?.options?.districtsByCity || {});
    for (const [candidateCity, districts] of Object.entries(byCity)) {
        if (normalizeLooseText(candidateCity) !== cityKey)
            continue;
        return uniqueTextValues(Array.isArray(districts) ? districts : []).sort((a, b) => a.localeCompare(b, "tr"));
    }
    const fromAuctions = uniqueTextValues(state.auctions
        .filter((row) => normalizeLooseText(row.city) === cityKey)
        .map((row) => String(row.district || "").trim()));
    return fromAuctions.sort((a, b) => a.localeCompare(b, "tr"));
}
function getAuctionVehicleBrands() {
    const brandsFromCatalog = Object.keys(VEHICLE_BRAND_MODEL_CATALOG);
    const brandsFromAuctions = state.auctions.map((row) => String(row.vehicle_brand || "").trim());
    return uniqueTextValues([...brandsFromCatalog, ...brandsFromAuctions]).sort((a, b) => a.localeCompare(b, "tr"));
}
function getAuctionVehicleModelsForBrand(brandRaw) {
    const brand = String(brandRaw || "").trim();
    if (!brand)
        return [];
    const brandKey = normalizeLooseText(brand);
    const modelsFromCatalog = Object.entries(VEHICLE_BRAND_MODEL_CATALOG)
        .filter(([candidate]) => normalizeLooseText(candidate) === brandKey)
        .flatMap(([, models]) => (Array.isArray(models) ? models : []));
    const modelsFromAuctions = state.auctions
        .filter((row) => normalizeLooseText(row.vehicle_brand) === brandKey)
        .map((row) => String(row.vehicle_model || "").trim());
    return uniqueTextValues([...modelsFromCatalog, ...modelsFromAuctions]).sort((a, b) => a.localeCompare(b, "tr"));
}
function fillAuctionCitySelect(preferredCity = "") {
    const values = getAuctionCityOptions();
    refillSimpleSelect(elements.auctionCityInput, values, "Il seciniz");
    const matched = findMatchingTextValue(values, preferredCity);
    elements.auctionCityInput.value = matched || "";
}
function fillAuctionDistrictSelect(preferredDistrict = "") {
    const cityValue = String(elements.auctionCityInput.value || "").trim();
    const values = getAuctionDistrictOptionsForCity(cityValue);
    const placeholder = cityValue ? "Ilce seciniz" : "Once il seciniz";
    refillSimpleSelect(elements.auctionDistrictInput, values, placeholder);
    elements.auctionDistrictInput.disabled = !cityValue;
    const matched = cityValue ? findMatchingTextValue(values, preferredDistrict) : "";
    elements.auctionDistrictInput.value = matched || "";
}
function fillAuctionVehicleBrandSelect(preferredBrand = "") {
    const values = getAuctionVehicleBrands();
    refillSimpleSelect(elements.auctionVehicleBrandInput, values, "Marka seciniz");
    const matched = findMatchingTextValue(values, preferredBrand);
    elements.auctionVehicleBrandInput.value = matched || "";
}
function fillAuctionVehicleModelSelect(preferredModel = "") {
    const brandValue = String(elements.auctionVehicleBrandInput.value || "").trim();
    const values = getAuctionVehicleModelsForBrand(brandValue);
    refillSimpleSelect(elements.auctionVehicleModelInput, values, "Model seciniz");
    elements.auctionVehicleModelInput.disabled = !brandValue;
    const matched = brandValue ? findMatchingTextValue(values, preferredModel) : "";
    elements.auctionVehicleModelInput.value = matched || "";
}
function refreshAuctionLocationSelects(preferredCity = "") {
    const currentCity = preferredCity || String(elements.auctionCityInput.value || "").trim();
    fillAuctionCitySelect(currentCity);
    fillAuctionDistrictSelect("");
    elements.auctionDistrictInput.value = "";
    elements.auctionNeighborhoodInput.value = "";
}
function refreshAuctionVehicleSelects(preferredBrand = "", preferredModel = "") {
    const currentBrand = preferredBrand || String(elements.auctionVehicleBrandInput.value || "").trim();
    const currentModel = preferredModel || String(elements.auctionVehicleModelInput.value || "").trim();
    fillAuctionVehicleBrandSelect(currentBrand);
    fillAuctionVehicleModelSelect(currentModel);
}
function fillAuctionForm(auction) {
    clearAuctionFieldErrors();
    elements.auctionIdInput.value = String(auction.id || "");
    elements.auctionLotNoInput.value = String(auction.lot_no || "");
    elements.auctionTitleInput.value = String(auction.title || "");
    elements.auctionGroupSelect.value = String(auction.product_group_id || "");
    fillAuctionCategorySelect();
    elements.auctionCategorySelect.value = String(auction.category_id || "");
    renderAuctionVehicleSection();
    renderAuctionMachineSection();
    elements.auctionMachineBrandInput.value = String(auction.machine_brand || "");
    elements.auctionMachineModelInput.value = String(auction.machine_model || "");
    elements.auctionMachineYearInput.value = String(auction.machine_year || "");
    elements.auctionMachineHoursInput.value = String(auction.machine_hours || "");
    elements.auctionMachineTypeInput.value = String(auction.machine_type || "");
    elements.auctionMachineWeightInput.value = String(auction.machine_weight || "");
    elements.auctionMachinePowerInput.value = String(auction.machine_power || "");
    fillMachineExtraFieldsInputs(auction.machine_attrs_json);
    elements.auctionStartPriceInput.value = String(Number(auction.start_price || 0));
    elements.auctionMinIncrementInput.value = String(Number(auction.min_increment || 1000));
    elements.auctionStatusInput.value = String(auction.status || "ACTIVE");
    elements.auctionStartsAtInput.value = toDateTimeLocal(auction.starts_at || auction.created_at || "");
    elements.auctionEndsAtInput.value = toDateTimeLocal(auction.ends_at);
    state.auctionImageDataUrls = normalizeAuctionImageList(auction.gallery_json || auction.gallery || auction.images || []);
    if (state.auctionImageDataUrls.length < 1) {
        const legacyImage = String(auction.image_url || "").trim();
        if (legacyImage)
            state.auctionImageDataUrls = [legacyImage];
    }
    renderAuctionImageGallery();
    refreshAuctionLocationSelects(String(auction.city || ""));
    elements.auctionNeighborhoodInput.value = "";
    elements.auctionDescriptionInput.value = String(auction.description || "");
    elements.auctionExtraEquipmentInput.value = String(auction.extra_equipment || auction.extraEquipment || "");
    state.auctionExpertiseFiles = [];
    state.auctionDocumentFiles = normalizeUploadedFileList(auction.document_files_json || auction.documentFiles || []);
    renderAuctionFileList("expertise");
    renderAuctionFileList("document");
    refreshAuctionVehicleSelects(String(auction.vehicle_brand || ""), String(auction.vehicle_model || ""));
    elements.auctionVehicleModelDetailInput.value = String(auction.vehicle_model_detail || "");
    elements.auctionVehicleYearInput.value = String(auction.vehicle_year || "");
    elements.auctionVehicleKmInput.value = String(auction.vehicle_km || "");
    elements.auctionVehicleFuelTypeInput.value = String(auction.vehicle_fuel_type || "");
    elements.auctionVehicleTransmissionInput.value = String(auction.vehicle_transmission || "");
    elements.auctionVehicleBodyTypeInput.value = String(auction.vehicle_body_type || "");
    elements.auctionVehicleColorInput.value = String(auction.vehicle_color || "");
    elements.auctionVehicleChassisNoInput.value = String(auction.vehicle_chassis_no || "");
    elements.auctionVehicleEngineVolumeInput.value = String(auction.vehicle_engine_volume || "");
    elements.auctionVehicleEnginePowerInput.value = String(auction.vehicle_engine_power || "");
    elements.auctionVehicleDriveTypeInput.value = String(auction.vehicle_drive_type || "");
    state.auctionVehicleConditionMap = normalizeVehicleConditionMap(auction.vehicle_condition_map_json || auction.vehicle_condition_map || auction.vehicleConditionMap || {});
    state.auctionVehicleConditionSelectedStatus = null;
    state.auctionVehicleConditionPartPicked = false;
    renderAuctionVehicleConditionMap();
    syncVehicleConditionLayoutControls();
    fillVehicleExpertiseMetaForm(normalizeVehicleExpertiseMeta(auction.vehicle_expertise_meta_json || auction.vehicle_expertise_meta || auction.vehicleExpertiseMeta || {}));
    updateFormHeadings();
}
function readAuctionFormPayload() {
    const startsAtLocal = String(elements.auctionStartsAtInput.value || "").trim();
    const endsAtLocal = String(elements.auctionEndsAtInput.value || "").trim();
    const imageList = normalizeAuctionImageList(state.auctionImageDataUrls || []);
    return {
        lotNo: String(elements.auctionLotNoInput.value || "").trim().toUpperCase(),
        title: String(elements.auctionTitleInput.value || "").trim(),
        groupId: String(elements.auctionGroupSelect.value || "").trim(),
        categoryId: String(elements.auctionCategorySelect.value || "").trim(),
        startPrice: Number(elements.auctionStartPriceInput.value || 0),
        minIncrement: Number(elements.auctionMinIncrementInput.value || 0),
        status: String(elements.auctionStatusInput.value || "ACTIVE"),
        startsAt: toIsoFromDateTimeLocal(startsAtLocal),
        endsAt: toIsoFromDateTimeLocal(endsAtLocal),
        city: String(elements.auctionCityInput.value || "").trim(),
        district: "",
        neighborhood: "",
        description: String(elements.auctionDescriptionInput.value || "").trim(),
        extraEquipment: "",
        machineBrand: String(elements.auctionMachineBrandInput.value || "").trim(),
        machineModel: String(elements.auctionMachineModelInput.value || "").trim(),
        machineYear: Number(elements.auctionMachineYearInput.value || 0),
        machineHours: Number(elements.auctionMachineHoursInput.value || 0),
        machineType: String(elements.auctionMachineTypeInput.value || "").trim(),
        machineWeight: Number(elements.auctionMachineWeightInput.value || 0),
        machinePower: String(elements.auctionMachinePowerInput.value || "").trim(),
        machineAttrsJson: collectMachineExtraFields(),
        vehicleBrand: String(elements.auctionVehicleBrandInput.value || "").trim(),
        vehicleModel: String(elements.auctionVehicleModelInput.value || "").trim(),
        vehicleModelDetail: String(elements.auctionVehicleModelDetailInput.value || "").trim(),
        vehicleYear: Number(elements.auctionVehicleYearInput.value || 0),
        vehicleKm: Number(elements.auctionVehicleKmInput.value || 0),
        vehicleFuelType: String(elements.auctionVehicleFuelTypeInput.value || "").trim(),
        vehicleTransmission: String(elements.auctionVehicleTransmissionInput.value || "").trim(),
        vehicleBodyType: String(elements.auctionVehicleBodyTypeInput.value || "").trim(),
        vehicleColor: String(elements.auctionVehicleColorInput.value || "").trim(),
        vehicleChassisNo: String(elements.auctionVehicleChassisNoInput.value || "").trim(),
        vehicleEngineVolume: String(elements.auctionVehicleEngineVolumeInput.value || "").trim(),
        vehicleEnginePower: String(elements.auctionVehicleEnginePowerInput.value || "").trim(),
        vehicleDriveType: String(elements.auctionVehicleDriveTypeInput.value || "").trim(),
        vehicleConditionMap: normalizeVehicleConditionMap(state.auctionVehicleConditionMap || {}),
        vehicleExpertiseMeta: readVehicleExpertiseMetaFromForm(),
        imageUrl: imageList[0] || "",
        images: imageList,
        expertiseFiles: [],
        documentFiles: normalizeUploadedFileList(state.auctionDocumentFiles || []),
    };
}
function readVehicleExpertiseMetaFromForm() {
    const structure = {};
    for (const field of VEHICLE_EXPERTISE_STRUCTURE_FIELDS) {
        const select = VEHICLE_EXPERTISE_STRUCTURE_INPUTS[field.key];
        const normalized = normalizeVehicleExpertiseStructureStatus(select?.value);
        if (!normalized || normalized === VEHICLE_EXPERTISE_STRUCTURE_DEFAULT_STATUS)
            continue;
        structure[field.key] = normalized;
    }
    const mechanical = {};
    for (const field of VEHICLE_EXPERTISE_MECHANICAL_FIELDS) {
        const select = VEHICLE_EXPERTISE_MECHANICAL_INPUTS[field.key];
        const normalized = normalizeVehicleExpertiseMechanicalStatus(select?.value);
        if (!normalized || normalized === VEHICLE_EXPERTISE_MECHANICAL_DEFAULT_STATUS)
            continue;
        mechanical[field.key] = normalized;
    }
    const tireStatus = normalizeVehicleExpertiseTireStatus(elements.expertiseTireGeneralInput?.value);
    const out = {};
    if (Object.keys(structure).length > 0)
        out.structure = structure;
    if (Object.keys(mechanical).length > 0)
        out.mechanical = mechanical;
    if (tireStatus && tireStatus !== VEHICLE_EXPERTISE_TIRE_DEFAULT_STATUS)
        out.tires = { general: tireStatus };
    return out;
}
function fillVehicleExpertiseMetaForm(input) {
    const meta = normalizeVehicleExpertiseMeta(input);
    const structure = meta.structure || {};
    const mechanical = meta.mechanical || {};
    const tireStatus = normalizeVehicleExpertiseTireStatus(meta.tires?.general) || VEHICLE_EXPERTISE_TIRE_DEFAULT_STATUS;
    for (const field of VEHICLE_EXPERTISE_STRUCTURE_FIELDS) {
        const value = normalizeVehicleExpertiseStructureStatus(structure[field.key]) || VEHICLE_EXPERTISE_STRUCTURE_DEFAULT_STATUS;
        const select = VEHICLE_EXPERTISE_STRUCTURE_INPUTS[field.key];
        if (select)
            select.value = value;
    }
    for (const field of VEHICLE_EXPERTISE_MECHANICAL_FIELDS) {
        const value = normalizeVehicleExpertiseMechanicalStatus(mechanical[field.key]) || VEHICLE_EXPERTISE_MECHANICAL_DEFAULT_STATUS;
        const select = VEHICLE_EXPERTISE_MECHANICAL_INPUTS[field.key];
        if (select)
            select.value = value;
    }
    if (elements.expertiseTireGeneralInput) {
        elements.expertiseTireGeneralInput.value = tireStatus;
    }
}
function resetVehicleExpertiseMetaForm() {
    for (const field of VEHICLE_EXPERTISE_STRUCTURE_FIELDS) {
        const select = VEHICLE_EXPERTISE_STRUCTURE_INPUTS[field.key];
        if (select)
            select.value = VEHICLE_EXPERTISE_STRUCTURE_DEFAULT_STATUS;
    }
    for (const field of VEHICLE_EXPERTISE_MECHANICAL_FIELDS) {
        const select = VEHICLE_EXPERTISE_MECHANICAL_INPUTS[field.key];
        if (select)
            select.value = VEHICLE_EXPERTISE_MECHANICAL_DEFAULT_STATUS;
    }
    if (elements.expertiseTireGeneralInput) {
        elements.expertiseTireGeneralInput.value = VEHICLE_EXPERTISE_TIRE_DEFAULT_STATUS;
    }
}
function markRequiredAuctionLabels() {
    for (const binding of getAllAuctionFieldBindings()) {
        const wrap = binding.element.closest(".fieldWrap");
        if (wrap)
            wrap.classList.add("requiredField");
    }
}
function clearAuctionFieldErrors() {
    const wraps = Array.from(elements.auctionForm.querySelectorAll(".fieldWrap.invalid"));
    for (const wrap of wraps) {
        wrap.classList.remove("invalid");
    }
    const uploadBlocks = Array.from(elements.auctionForm.querySelectorAll(".uploadBlock.invalid"));
    for (const block of uploadBlocks) {
        block.classList.remove("invalid");
    }
    const hints = Array.from(elements.auctionForm.querySelectorAll(".fieldError"));
    for (const hint of hints) {
        hint.remove();
    }
    const allKeys = [...AUCTION_REQUIRED_FIELD_KEYS, "images", "documentFiles"];
    for (const key of allKeys) {
        const binding = getAuctionFieldBinding(key);
        if (!binding)
            continue;
        binding.element.removeAttribute("aria-invalid");
    }
}
function showAuctionFieldError(issue) {
    const binding = getAuctionFieldBinding(issue.key);
    if (!binding)
        return;
    binding.element.setAttribute("aria-invalid", "true");
    const wrap = binding.element.closest(".fieldWrap");
    const block = binding.element.closest(".uploadBlock");
    const target = wrap || block;
    if (!target)
        return;
    target.classList.add("invalid");
    let hint = target.querySelector(".fieldError");
    if (!hint) {
        hint = document.createElement("small");
        hint.className = "fieldError";
        target.appendChild(hint);
    }
    hint.textContent = issue.message;
}
function validateAuctionFormPayload(payload) {
    const issues = [];
    const seen = new Set();
    const addIssue = (key, message) => {
        if (seen.has(key))
            return;
        const binding = getAuctionFieldBinding(key);
        if (!binding)
            return;
        issues.push({ key, label: binding.label, message });
        seen.add(key);
    };
    if (!String(payload.lotNo || "").trim())
        addIssue("lotNo", "Ihale no zorunludur.");
    if (!String(payload.title || "").trim())
        addIssue("title", "Ihale basligi zorunludur.");
    if (!String(payload.groupId || "").trim())
        addIssue("groupId", "Urun grubu secimi zorunludur.");
    if (!String(payload.categoryId || "").trim())
        addIssue("categoryId", "Kategori secimi zorunludur.");
    const startsAt = String(payload.startsAt || "").trim();
    const endsAt = String(payload.endsAt || "").trim();
    const startTime = startsAt ? new Date(startsAt).getTime() : Number.NaN;
    const endTime = endsAt ? new Date(endsAt).getTime() : Number.NaN;
    if (!startsAt)
        addIssue("startsAt", "Baslangic tarihi zorunludur.");
    else if (Number.isNaN(startTime))
        addIssue("startsAt", "Baslangic tarihi gecersiz.");
    if (!endsAt)
        addIssue("endsAt", "Bitis tarihi zorunludur.");
    else if (Number.isNaN(endTime))
        addIssue("endsAt", "Bitis tarihi gecersiz.");
    if (!Number.isNaN(startTime) && !Number.isNaN(endTime) && endTime <= startTime) {
        addIssue("endsAt", "Bitis tarihi, baslangic tarihinden sonra olmalidir.");
    }
    if (!Number.isFinite(Number(payload.startPrice)) || Number(payload.startPrice) <= 0) {
        addIssue("startPrice", "Baslangic bedeli sifirdan buyuk olmalidir.");
    }
    if (!Number.isFinite(Number(payload.minIncrement)) || Number(payload.minIncrement) <= 0) {
        addIssue("minIncrement", "Minimum artis sifirdan buyuk olmalidir.");
    }
    const galleryBytes = getGalleryTotalBytes(payload.images || []);
    if (galleryBytes > MAX_AUCTION_GALLERY_TOTAL_BYTES) {
        addIssue("images", `Gorsellerin toplam boyutu cok buyuk. En fazla ${formatBytes(MAX_AUCTION_GALLERY_TOTAL_BYTES)} olabilir.`);
    }
    const documentBytes = getReportTotalBytes(payload.documentFiles || []);
    if (documentBytes > MAX_AUCTION_REPORT_TOTAL_BYTES) {
        addIssue("documentFiles", `Dokumanlarin toplam boyutu cok buyuk. En fazla ${formatBytes(MAX_AUCTION_REPORT_TOTAL_BYTES)} olabilir.`);
    }
    return issues;
}
function applyAuctionValidationIssues(issues) {
    if (!Array.isArray(issues) || issues.length < 1)
        return;
    clearAuctionFieldErrors();
    for (const issue of issues) {
        showAuctionFieldError(issue);
    }
    const labels = Array.from(new Set(issues.map((issue) => issue.label)));
    showAuctionModalStatus(`Lütfen şu alanları kontrol edin: ${labels.join(", ")}`, "error");
    setStatus(`Lutfen zorunlu alanlari kontrol edin: ${labels.join(", ")}`, "error");
    const firstBinding = getAuctionFieldBinding(issues[0].key);
    if (firstBinding) {
        firstBinding.element.focus();
        if (typeof firstBinding.element.select === "function") {
            try {
                firstBinding.element.select();
            }
            catch {
                // select her input turunde desteklenmeyebilir
            }
        }
    }
}
function normalizeSearchText(value) {
    return String(value || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replaceAll("ı", "i");
}
function parseAuctionValidationIssuesFromMessage(messageRaw) {
    const message = normalizeSearchText(messageRaw);
    const issues = [];
    const seen = new Set();
    const addIssue = (key, issueMessage) => {
        if (seen.has(key))
            return;
        const binding = getAuctionFieldBinding(key);
        if (!binding)
            return;
        issues.push({ key, label: binding.label, message: issueMessage });
        seen.add(key);
    };
    if (message.includes("ihale no zorunludur") || message.includes("ihale no") && message.includes("kullaniliyor")) {
        addIssue("lotNo", "Ihale no alanini kontrol edin.");
    }
    if (message.includes("ihale basligi zorunludur"))
        addIssue("title", "Ihale basligi zorunludur.");
    if (message.includes("baslangic bedeli"))
        addIssue("startPrice", "Baslangic bedeli alanini kontrol edin.");
    if (message.includes("min artis"))
        addIssue("minIncrement", "Minimum artis alanini kontrol edin.");
    if (message.includes("baslangic tarihi"))
        addIssue("startsAt", "Baslangic tarihi alanini kontrol edin.");
    if (message.includes("bitis tarihi"))
        addIssue("endsAt", "Bitis tarihi alanini kontrol edin.");
    if (message.includes("urun grubu") && message.includes("zorunlu"))
        addIssue("groupId", "Urun grubu secimi zorunludur.");
    if (message.includes("kategori") && message.includes("zorunlu"))
        addIssue("categoryId", "Kategori secimi zorunludur.");
    if (message.includes("secilen urun grubu bulunamadi"))
        addIssue("groupId", "Secilen urun grubu bulunamadi.");
    if (message.includes("secilen kategori bulunamadi"))
        addIssue("categoryId", "Secilen kategori bulunamadi.");
    if (message.includes("kategori secilen urun grubuna ait degil")) {
        addIssue("groupId", "Urun grubu ile kategori eslesmiyor.");
        addIssue("categoryId", "Urun grubu ile kategori eslesmiyor.");
    }
    if (message.includes("gorsel") && message.includes("toplam boyut")) {
        addIssue("images", "Gorsellerin toplam boyutu fazla. Bir kismini kaldirip tekrar deneyin.");
    }
    if (message.includes("gorsel") && message.includes("cok buyuk")) {
        addIssue("images", "Gorsel boyutu buyuk. Daha kucuk gorseller kullanin.");
    }
    if (message.includes("dokuman") && message.includes("toplam boyut")) {
        addIssue("documentFiles", "Dokumanlarin toplam boyutu fazla.");
    }
    if (message.includes("payload too large") || message.includes("request entity too large") || message.includes("string or blob too big")) {
        addIssue("images", "Yuklenen medya boyutu fazla. Gorsel veya dosya sayisini azaltin.");
    }
    return issues;
}
function handleAuctionSubmitError(error) {
    const message = String(error?.message || "Ihale kaydedilemedi. Alanlari kontrol edip tekrar deneyin.");
    const issues = parseAuctionValidationIssuesFromMessage(message);
    if (issues.length > 0) {
        applyAuctionValidationIssues(issues);
        return;
    }
    setStatus(message, "error");
    showAuctionModalStatus(message, "error");
}
function showAuctionModalStatus(message, kind) {
    const status = byId("auctionModalStatus");
    status.className = `auctionModalStatus ${kind}`;
    status.textContent = message;
    if (message)
        status.scrollIntoView({ block: "nearest" });
}
function resetGroupForm() {
    elements.groupNameInput.value = "";
}
function resetCategoryForm() {
    elements.categoryNameInput.value = "";
    if (state.groups.length > 0) {
        elements.categoryGroupSelect.value = String(state.groups[0].id || "");
    }
}
function resetAuctionForm() {
    clearAuctionFieldErrors();
    elements.auctionIdInput.value = "";
    elements.auctionLotNoInput.value = "";
    elements.auctionTitleInput.value = "";
    const firstGroup = state.groups.find((x) => Number(x.is_active || 0) === 1) || state.groups[0] || null;
    elements.auctionGroupSelect.value = firstGroup ? String(firstGroup.id || "") : "";
    fillAuctionCategorySelect();
    renderAuctionVehicleSection();
    const categoryOptions = Array.from(elements.auctionCategorySelect.options);
    const firstCategory = categoryOptions.find((opt) => String(opt.value || "").trim().length > 0);
    elements.auctionCategorySelect.value = firstCategory ? String(firstCategory.value || "") : "";
    elements.auctionStartPriceInput.value = "";
    elements.auctionMinIncrementInput.value = "1000";
    elements.auctionStatusInput.value = "ACTIVE";
    const now = new Date();
    const startsAt = new Date(now.getTime() + 5 * 60 * 1000);
    const endsAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    elements.auctionStartsAtInput.value = toDateTimeLocal(startsAt.toISOString());
    elements.auctionEndsAtInput.value = toDateTimeLocal(endsAt.toISOString());
    clearAuctionImageSelection();
    refreshAuctionLocationSelects("");
    elements.auctionNeighborhoodInput.value = "";
    elements.auctionDescriptionInput.value = "";
    elements.auctionExtraEquipmentInput.value = "";
    state.auctionExpertiseFiles = [];
    state.auctionDocumentFiles = [];
    renderAuctionFileList("expertise");
    renderAuctionFileList("document");
    refreshAuctionVehicleSelects("", "");
    elements.auctionVehicleModelDetailInput.value = "";
    elements.auctionVehicleYearInput.value = "";
    elements.auctionVehicleKmInput.value = "";
    elements.auctionVehicleFuelTypeInput.value = "";
    elements.auctionVehicleTransmissionInput.value = "";
    elements.auctionVehicleBodyTypeInput.value = "";
    elements.auctionVehicleColorInput.value = "";
    elements.auctionVehicleChassisNoInput.value = "";
    elements.auctionVehicleEngineVolumeInput.value = "";
    elements.auctionVehicleEnginePowerInput.value = "";
    elements.auctionVehicleDriveTypeInput.value = "";
    state.auctionVehicleConditionMap = {};
    state.auctionVehicleConditionSelectedStatus = null;
    state.auctionVehicleConditionPartPicked = false;
    if (!isVehicleConditionPartKey(String(state.auctionVehicleConditionSelectedPart || ""))) {
        state.auctionVehicleConditionSelectedPart = VEHICLE_CONDITION_PARTS[0]?.key || "";
    }
    state.auctionVehicleConditionStep = normalizeVehicleConditionLayoutStep(state.auctionVehicleConditionStep);
    renderAuctionVehicleConditionMap();
    syncVehicleConditionLayoutControls();
    resetVehicleExpertiseMetaForm();
    updateFormHeadings();
}
function ensureAuctionSelectionDefaults() {
    if (!elements.auctionGroupSelect.value) {
        const firstGroup = state.groups.find((x) => Number(x.is_active || 0) === 1) || state.groups[0] || null;
        if (firstGroup)
            elements.auctionGroupSelect.value = String(firstGroup.id || "");
    }
}
const MACHINE_EXTRA_FIELDS = {
    "Ekskavatör (Kepçe)": [
        { key: "bucket_capacity", label: "Kova Kapasitesi", unit: "m³" },
        { key: "dig_depth", label: "Kazı Derinliği", unit: "m" },
        { key: "reach", label: "Kazı Erişimi", unit: "m" },
        { key: "breakout_force", label: "Koparma Kuvveti", unit: "kN" },
    ],
    "Beko Loder (Kazıcı-Yükleyici)": [
        { key: "dig_depth", label: "Kazıcı Kol Derinliği", unit: "m" },
        { key: "bucket_capacity", label: "Ön Kepçe Kapasitesi", unit: "m³" },
        { key: "tipping_load", label: "Devirme Yükü", unit: "kg" },
    ],
    "Loder (Yükleyici)": [
        { key: "bucket_capacity", label: "Kepçe Kapasitesi", unit: "m³" },
        { key: "tipping_load", label: "Devirme Yükü", unit: "kg" },
    ],
    "Greyder": [
        { key: "blade_width", label: "Bıçak Boyu", unit: "m" },
    ],
    "Silindir": [
        { key: "drum_width", label: "Bant (Tambur) Genişliği", unit: "mm" },
        { key: "drum_type", label: "Tambur Tipi", unit: "" },
    ],
    "Mobil Vinç": [
        { key: "lifting_capacity", label: "Kaldırma Kapasitesi", unit: "ton" },
        { key: "boom_length", label: "Bom Boyu", unit: "m" },
    ],
    "Teleskopik Yükleyici": [
        { key: "lifting_capacity", label: "Kaldırma Kapasitesi", unit: "kg" },
        { key: "lift_height", label: "Kaldırma Yüksekliği", unit: "m" },
    ],
    "Fore Kazık Makinesi": [
        { key: "max_depth", label: "Maks. Kazık Derinliği", unit: "m" },
        { key: "max_diameter", label: "Maks. Kazık Çapı", unit: "mm" },
        { key: "torque", label: "Tork", unit: "kNm" },
    ],
    "Sondaj Makinesi": [
        { key: "drill_depth", label: "Delme Derinliği", unit: "m" },
        { key: "drill_diameter", label: "Delme Çapı", unit: "mm" },
        { key: "torque", label: "Tork", unit: "kNm" },
    ],
    "Kaya Delici (Ankraj)": [
        { key: "drill_diameter", label: "Delme Çapı", unit: "mm" },
        { key: "drill_depth", label: "Delme Derinliği", unit: "m" },
        { key: "torque", label: "Tork", unit: "kNm" },
    ],
    "Kaya Kamyonu": [
        { key: "capacity_tons", label: "Kapasite", unit: "ton" },
        { key: "body_volume", label: "Kasa Hacmi", unit: "m³" },
    ],
    "Transmikser": [
        { key: "drum_capacity", label: "Mikser Hacmi", unit: "m³" },
        { key: "chassis_brand", label: "Şasi Markası", unit: "" },
    ],
    "Beton Pompası": [
        { key: "boom_length", label: "Bom Uzunluğu", unit: "m" },
        { key: "pump_capacity", label: "Pompalama Kapasitesi", unit: "m³/saat" },
    ],
    "Asfalt Makinesi": [
        { key: "paving_width", label: "Serim Genişliği", unit: "m" },
        { key: "capacity_tons", label: "Kapasite", unit: "ton/saat" },
    ],
    "Finişer": [
        { key: "paving_width", label: "Serim Genişliği", unit: "m" },
    ],
    "Beton Dağıtıcı": [
        { key: "boom_length", label: "Bom Uzunluğu", unit: "m" },
    ],
    "Dizel Çekiç": [
        { key: "hammer_weight", label: "Çekiç Ağırlığı", unit: "kg" },
    ],
};
const MACHINE_BRANDS = [
    "Akerman", "Atlas Copco", "Bomag", "Case", "Caterpillar (CAT)", "CNH", "Daewoo", "Doosan",
    "Dynapac", "Fiat-Allis", "Furukawa", "Hidromek", "Hitachi", "Holland", "Honda Power",
    "Hyoung", "Hyundai", "JCB", "Kawasaki", "Kobelco", "Komatsu", "Kubota", "Liebherr",
    "LiuGong", "MAN", "Mecalac", "New Holland", "Paletli", "Putmevister", "Randon",
    "Sany", "SDLG", "Sennebogen", "Sumitomo", "Takeuchi", "Terex", "Toyota", "Vermeer",
    "Volvo CE", "Wacker Neuson", "XCMG", "Yanmar", "Zoomlion",
];
function refreshMachineBrandInput() {
    const current = String(elements.auctionMachineBrandInput.value || "");
    elements.auctionMachineBrandInput.innerHTML = '<option value="">Marka seçiniz</option>';
    for (const brand of MACHINE_BRANDS) {
        const opt = document.createElement("option");
        opt.value = brand;
        opt.textContent = brand;
        elements.auctionMachineBrandInput.appendChild(opt);
    }
    if (current)
        elements.auctionMachineBrandInput.value = current;
}
function renderAuctionMachineSection() {
    const selectedGroupId = String(elements.auctionGroupSelect.value || "");
    const selectedGroup = state.groups.find((x) => String(x.id || "") === selectedGroupId);
    const groupName = String(selectedGroup?.name || "").toLowerCase();
    const isMachineGroup = groupName.includes("iş makinesi") || groupName.includes("is makinesi") || groupName.includes("iş makina") || groupName.includes("is makina");
    if (!isMachineGroup) {
        elements.auctionMachineSection.classList.add("hide");
        return;
    }
    elements.auctionMachineSection.classList.remove("hide");
    refreshMachineBrandInput();
    const selectedCategoryName = elements.auctionCategorySelect.selectedOptions[0]?.textContent || "";
    const extraFields = MACHINE_EXTRA_FIELDS[selectedCategoryName] || null;
    const container = elements.auctionMachineExtraFields;
    if (!extraFields || extraFields.length < 1) {
        container.innerHTML = "";
        return;
    }
    container.innerHTML = `<h5>${escapeHtml(selectedCategoryName)} Özellikleri</h5><div class="row3">${extraFields.map((f) => `<label class="fieldWrap"><span>${escapeHtml(f.label)}${f.unit ? ` (${escapeHtml(f.unit)})` : ""}</span><input type="text" class="machineExtraInput" data-key="${escapeHtml(f.key)}" placeholder="${escapeHtml(f.label)}"></label>`).join("")}</div>`;
}
function collectMachineExtraFields() {
    const inputs = elements.auctionMachineExtraFields.querySelectorAll(".machineExtraInput");
    const out = {};
    inputs.forEach((el) => {
        const key = String(el.dataset.key || "").trim();
        const val = String(el.value || "").trim();
        if (key && val)
            out[key] = val;
    });
    return Object.keys(out).length > 0 ? JSON.stringify(out) : "";
}
function fillMachineExtraFieldsInputs(json) {
    const extra = {};
    if (typeof json === "string") {
        try {
            const p = JSON.parse(json);
            Object.assign(extra, p);
        }
        catch { }
    }
    else if (json && typeof json === "object") {
        Object.assign(extra, json);
    }
    elements.auctionMachineExtraFields.querySelectorAll(".machineExtraInput").forEach((el) => {
        const key = String(el.dataset.key || "").trim();
        if (key && extra[key] !== undefined)
            el.value = extra[key];
    });
}
function renderAuctionVehicleSection() {
    const selectedGroupId = String(elements.auctionGroupSelect.value || "");
    const selectedGroup = state.groups.find((x) => String(x.id || "") === selectedGroupId);
    const groupName = String(selectedGroup?.name || "").toLowerCase();
    const isMachineGroup = groupName.includes("iş makinesi") || groupName.includes("is makinesi") || groupName.includes("iş makina") || groupName.includes("is makina");
    const isVehicleGroup = (groupName.includes("vasita") || groupName.includes("otomotiv")) && !isMachineGroup;
    elements.auctionVehicleSection.classList.toggle("hide", !isVehicleGroup);
}
function showAuctionForm() {
    elements.auctionModal.classList.remove("hide");
    document.body.classList.add("modalOpen");
    // Şehir/ilçe seçeneklerini yenile (özellikle düzenleme modunda önemli)
    refreshAuctionLocationSelects(String(elements.auctionCityInput.value || ""));
    showAuctionModalStatus("", "ok");
}
function hideAuctionForm() {
    elements.auctionModal.classList.add("hide");
    if (elements.auctionBidsModal?.classList.contains("hide")) {
        document.body.classList.remove("modalOpen");
    }
}
function showAuctionBidsModal() {
    if (!elements.auctionBidsModal)
        return;
    elements.auctionBidsModal.classList.remove("hide");
    document.body.classList.add("modalOpen");
}
function hideAuctionBidsModal() {
    if (!elements.auctionBidsModal)
        return;
    elements.auctionBidsModal.classList.add("hide");
    if (elements.auctionModal.classList.contains("hide")) {
        document.body.classList.remove("modalOpen");
    }
}
function renderAuctionBidHistoryModal() {
    const payload = state.auctionBidHistory || {};
    const auction = payload.auction || {};
    const bids = Array.isArray(payload.bids) ? payload.bids : [];
    const participants = Array.isArray(payload.participants) ? payload.participants : [];
    const winner = payload.winner || null;
    const lotNo = String(auction.lotNo || "-");
    const title = String(auction.title || "-");
    elements.auctionBidsTitle.textContent = `Ihale Teklifleri: ${lotNo} - ${title}`;
    const currentBidValue = auction.currentBid === null || auction.currentBid === undefined ? "-" : `${formatMoney(auction.currentBid)} TL`;
    const winnerLabel = auction.isEnded ? "Ihale Kazanan Teklif" : "Guncel Lider Teklif";
    const winnerHtml = winner
        ? `<div class="bidWinnerRow">${escapeHtml(winnerLabel)}: ${escapeHtml(winner.bidderName || "-")} (${escapeHtml(winner.bidderEmail || "-")}) - ${formatMoney(winner.amount)} TL - ${escapeHtml(formatDate(winner.createdAt || ""))}</div>`
        : `<div class="bidWinnerRow">Bu ihalede henuz teklif bulunmuyor.</div>`;
    elements.auctionBidsSummary.innerHTML = `
    ${winnerHtml}
    <div class="bidSummaryItem">
      <div class="bidSummaryLabel">Durum</div>
      <div class="bidSummaryValue">${escapeHtml(formatAuctionStatus(String(auction.status || "")))}</div>
    </div>
    <div class="bidSummaryItem">
      <div class="bidSummaryLabel">Bitis Zamani</div>
      <div class="bidSummaryValue">${escapeHtml(formatDate(auction.endsAt || ""))}</div>
    </div>
    <div class="bidSummaryItem">
      <div class="bidSummaryLabel">Toplam Teklif</div>
      <div class="bidSummaryValue">${escapeHtml(String(payload.totalBidCount ?? bids.length))}</div>
    </div>
    <div class="bidSummaryItem">
      <div class="bidSummaryLabel">Teklif Veren Kullanici</div>
      <div class="bidSummaryValue">${escapeHtml(String(participants.length))}</div>
    </div>
    <div class="bidSummaryItem">
      <div class="bidSummaryLabel">Guncel Teklif</div>
      <div class="bidSummaryValue">${escapeHtml(String(currentBidValue))}</div>
    </div>
  `;
    const formatAutoBidLimit = (maxAmount, isActive) => {
        if (maxAmount === null || maxAmount === undefined)
            return "-";
        const amount = Number(maxAmount);
        if (!Number.isFinite(amount) || amount <= 0)
            return "-";
        return `${formatMoney(amount)} TL ${isActive === true ? "(Açık)" : "(Pasif)"}`;
    };
    if (bids.length < 1) {
        elements.auctionBidsRows.innerHTML = '<tr><td colspan="6"><div class="emptyState">Bu ihalede teklif kaydi yok.</div></td></tr>';
        return;
    }
    elements.auctionBidsRows.innerHTML = bids
        .map((row, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${escapeHtml(row.bidderName || "-")}</td>
        <td>${escapeHtml(row.bidderEmail || "-")}</td>
        <td>${formatMoney(row.amount)} TL</td>
        <td>${escapeHtml(formatAutoBidLimit(row.autoBidMax, row.autoBidActive))}</td>
        <td>${escapeHtml(formatDate(row.createdAt || ""))}</td>
      </tr>
    `)
        .join("");
}
function bindDropzoneUpload(dropzone, input, onFiles) {
    dropzone.addEventListener("click", () => input.click());
    dropzone.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ")
            return;
        event.preventDefault();
        input.click();
    });
    dropzone.addEventListener("dragover", (event) => {
        event.preventDefault();
        dropzone.classList.add("dragOver");
    });
    dropzone.addEventListener("dragleave", () => {
        dropzone.classList.remove("dragOver");
    });
    dropzone.addEventListener("drop", async (event) => {
        event.preventDefault();
        dropzone.classList.remove("dragOver");
        const files = Array.from(event.dataTransfer?.files || []);
        if (files.length < 1)
            return;
        await onFiles(files);
    });
}
async function addAuctionImagesFromFiles(files) {
    if (files.length < 1)
        return;
    const acceptedCount = Math.max(0, MAX_AUCTION_IMAGE_COUNT - state.auctionImageDataUrls.length);
    if (acceptedCount < 1) {
        setStatus(`En fazla ${MAX_AUCTION_IMAGE_COUNT} gorsel yukleyebilirsiniz.`, "warn");
        return;
    }
    const queue = files.slice(0, acceptedCount);
    let added = 0;
    let skippedForSize = 0;
    setStatus("Gorseller isleniyor...", "warn");
    for (const file of queue) {
        const type = String(file.type || "").toLowerCase();
        if (!ALLOWED_IMAGE_TYPES.has(type)) {
            continue;
        }
        try {
            const dataUrl = await optimizeAuctionImage(file);
            const currentTotal = getGalleryTotalBytes(state.auctionImageDataUrls);
            const nextTotal = currentTotal + estimateStoredValueBytes(dataUrl);
            if (nextTotal > MAX_AUCTION_GALLERY_TOTAL_BYTES) {
                skippedForSize += 1;
                continue;
            }
            state.auctionImageDataUrls.push(dataUrl);
            added += 1;
        }
        catch (error) {
            console.error(error);
        }
    }
    state.auctionImageDataUrls = normalizeAuctionImageList(state.auctionImageDataUrls);
    renderAuctionImageGallery();
    if (added > 0) {
        const totalBytes = getGalleryTotalBytes(state.auctionImageDataUrls);
        if (skippedForSize > 0) {
            setStatus(`${added} gorsel eklendi. ${skippedForSize} dosya toplam boyut siniri nedeniyle atlandi (${formatBytes(MAX_AUCTION_GALLERY_TOTAL_BYTES)}).`, "warn");
        }
        else {
            setStatus(`${added} gorsel eklendi. Toplam gorsel boyutu: ${formatBytes(totalBytes)}.`, "ok");
        }
    }
    else {
        if (skippedForSize > 0) {
            setStatus(`Gorseller eklenemedi. Toplam gorsel boyutu en fazla ${formatBytes(MAX_AUCTION_GALLERY_TOTAL_BYTES)} olabilir.`, "error");
        }
        else {
            setStatus("Uygun gorsel bulunamadi.", "error");
        }
    }
}
async function addReportFiles(files, mode) {
    if (files.length < 1)
        return;
    const current = mode === "expertise" ? state.auctionExpertiseFiles : state.auctionDocumentFiles;
    const acceptedCount = Math.max(0, MAX_AUCTION_FILE_COUNT - current.length);
    if (acceptedCount < 1) {
        setStatus(`En fazla ${MAX_AUCTION_FILE_COUNT} dosya yukleyebilirsiniz.`, "warn");
        return;
    }
    let added = 0;
    let skippedForSize = 0;
    for (const file of files.slice(0, acceptedCount)) {
        const type = String(file.type || "").toLowerCase();
        if (!ALLOWED_REPORT_FILE_TYPES.has(type)) {
            continue;
        }
        if (file.size > MAX_AUCTION_FILE_BYTES) {
            continue;
        }
        try {
            const dataUrl = await readGenericFileAsDataUrl(file);
            const currentTotal = getReportTotalBytes(current);
            const nextTotal = currentTotal + estimateStoredValueBytes(dataUrl);
            if (nextTotal > MAX_AUCTION_REPORT_TOTAL_BYTES) {
                skippedForSize += 1;
                continue;
            }
            current.push({
                name: String(file.name || "dosya").slice(0, 140),
                type,
                size: Number(file.size || 0),
                dataUrl,
            });
            added += 1;
        }
        catch (error) {
            console.error(error);
        }
    }
    if (mode === "expertise") {
        state.auctionExpertiseFiles = normalizeUploadedFileList(current);
    }
    else {
        state.auctionDocumentFiles = normalizeUploadedFileList(current);
    }
    renderAuctionFileList(mode);
    const label = mode === "expertise" ? "Ekspertiz" : "Dokuman";
    const totalBytes = getReportTotalBytes(mode === "expertise" ? state.auctionExpertiseFiles : state.auctionDocumentFiles);
    if (added > 0) {
        if (skippedForSize > 0) {
            setStatus(`${label} dosyalari guncellendi (${added} yeni). ${skippedForSize} dosya toplam boyut siniri nedeniyle atlandi (${formatBytes(MAX_AUCTION_REPORT_TOTAL_BYTES)}).`, "warn");
        }
        else {
            setStatus(`${label} dosyalari guncellendi (${added} yeni, toplam ${formatBytes(totalBytes)}).`, "ok");
        }
    }
    else {
        if (skippedForSize > 0) {
            setStatus(`${label} dosyalari eklenemedi. Toplam dosya boyutu en fazla ${formatBytes(MAX_AUCTION_REPORT_TOTAL_BYTES)} olabilir.`, "warn");
        }
        else {
            setStatus(`${label} icin uygun dosya bulunamadi.`, "warn");
        }
    }
}
function renderAuctionImageGallery() {
    const rows = normalizeAuctionImageList(state.auctionImageDataUrls || []);
    state.auctionImageDataUrls = rows;
    if (rows.length < 1) {
        elements.auctionImageGallery.innerHTML = "";
        elements.auctionImageMeta.textContent = "Henuz dosya secilmedi.";
        return;
    }
    const totalBytes = getGalleryTotalBytes(rows);
    elements.auctionImageMeta.textContent = `${rows.length} gorsel secili (${formatBytes(totalBytes)}). Ilk gorsel kart gorseli olarak kullanilacak.`;
    elements.auctionImageGallery.innerHTML = rows
        .map((dataUrl, index) => `
        <div class="uploadItem">
          <img src="${escapeHtml(dataUrl)}" alt="Gorsel ${index + 1}">
          <div class="uploadItemMeta">
            <strong>Gorsel ${index + 1}</strong>
            <button class="removeTinyBtn" type="button" data-remove-image-index="${index}">Sil</button>
          </div>
        </div>
      `)
        .join("");
}
function renderAuctionFileList(mode) {
    const isExpertise = mode === "expertise";
    const rows = normalizeUploadedFileList(isExpertise ? state.auctionExpertiseFiles : state.auctionDocumentFiles);
    const targetList = isExpertise ? elements.auctionExpertiseList : elements.auctionDocumentList;
    const targetMeta = isExpertise ? elements.auctionExpertiseMeta : elements.auctionDocumentMeta;
    const datasetAttr = isExpertise ? "data-remove-expertise-index" : "data-remove-document-index";
    const emptyLabel = isExpertise ? "Henuz ekspertiz dosyasi secilmedi." : "Henuz dokuman secilmedi.";
    if (isExpertise)
        state.auctionExpertiseFiles = rows;
    else
        state.auctionDocumentFiles = rows;
    if (rows.length < 1) {
        targetMeta.textContent = emptyLabel;
        targetList.innerHTML = '<div class="fileItemEmpty">Dosya bulunmuyor.</div>';
        return;
    }
    const totalBytes = getReportTotalBytes(rows);
    targetMeta.textContent = `${rows.length} dosya secili (${formatBytes(totalBytes)}).`;
    targetList.innerHTML = rows
        .map((item, index) => {
        const icon = item.type.includes("pdf") ? "fa-file-pdf" : "fa-image";
        return `
        <div class="fileItem">
          <span class="fileItemName">
            <i class="fas ${icon}"></i>
            <span>${escapeHtml(item.name || `dosya-${index + 1}`)}</span>
            <em>${escapeHtml(formatBytes(Number(item.size || estimateDataUrlBytes(item.dataUrl))))}</em>
          </span>
          <button class="removeTinyBtn" type="button" ${datasetAttr}="${index}">Sil</button>
        </div>
      `;
    })
        .join("");
}
function renderAuctionVehicleConditionMap() {
    const selectedStatus = state.auctionVehicleConditionPartPicked
        ? normalizeVehicleConditionStatusKey(state.auctionVehicleConditionMap[String(state.auctionVehicleConditionSelectedPart)]) || "ORIGINAL"
        : null;
    const map = normalizeVehicleConditionMap(state.auctionVehicleConditionMap || {});
    state.auctionVehicleConditionMap = map;
    const layout = normalizeVehicleConditionLayout(state.auctionVehicleConditionLayout || {});
    state.auctionVehicleConditionLayout = layout;
    const scale = normalizeVehicleConditionScale(state.auctionVehicleConditionScale);
    state.auctionVehicleConditionScale = scale;
    if (!isVehicleConditionPartKey(String(state.auctionVehicleConditionSelectedPart || ""))) {
        state.auctionVehicleConditionSelectedPart = VEHICLE_CONDITION_PARTS[0]?.key || "";
    }
    const statusButtons = Array.from(elements.auctionVehicleConditionToolbar.querySelectorAll("button[data-condition-status]"));
    for (const button of statusButtons) {
        const key = normalizeVehicleConditionStatusKey(button.dataset.conditionStatus);
        button.disabled = !state.auctionVehicleConditionPartPicked;
        button.classList.toggle("active", !!selectedStatus && key === selectedStatus);
        button.setAttribute("aria-pressed", String(!!selectedStatus && key === selectedStatus));
    }
    const partsMarkup = VEHICLE_CONDITION_PARTS.map((part) => {
        const status = normalizeVehicleConditionStatusKey(map[part.key]);
        // İşaretlenmeyen parçalar "orijinal" (yeşil) olarak kabul edilir
        const effectiveStatus = status || "ORIGINAL";
        const statusClass = getVehicleConditionStatusClass(effectiveStatus);
        const statusLabel = getVehicleConditionStatusLabel(effectiveStatus);
        const partClass = `part-${part.key}`;
        const shouldShowCode = true; // Orijinal kodunu da göster (O)
        const code = getVehicleConditionStatusCode(effectiveStatus);
        const pos = VEHICLE_CONDITION_TEXT_POSITIONS[part.key] || [200, 250];
        const path = VEHICLE_CONDITION_PART_PATHS[part.key] || "";
        const offset = layout[part.key] || { x: 0, y: 0 };
        const transform = offset.x !== 0 || offset.y !== 0 ? ` transform="translate(${offset.x * 1280 / 467} ${offset.y * 1120 / 551})"` : "";
        const selectedClass = state.auctionVehicleConditionPartPicked && part.key === state.auctionVehicleConditionSelectedPart ? "is-layout-selected" : "";
        // Sadece editörde "işaretlenmedi" etiketi göster, görünümde orijinal görünsün
        const ariaLabel = status ? statusLabel : `${statusLabel} (varsayılan)`;
        return `
      <g class="conditionSvgPart ${statusClass} ${selectedClass} ${partClass}" data-part-key="${part.key}" role="button" aria-label="${escapeHtml(part.label)} ${escapeHtml(ariaLabel)}"${transform}>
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
    elements.auctionVehicleConditionMap.innerHTML = `
    <svg class="conditionSvg conditionSvgInteractive" viewBox="30 20 900 1080" role="img" aria-label="Arac kaporta durum haritasi">
      <g class="conditionScaleLayer" ${scaleTransform}>
        <image class="conditionBaseImage" href="/vehicle-condition-base.png" x="0" y="0" width="1280" height="1120" preserveAspectRatio="xMidYMid meet"></image>
        ${partsMarkup}
      </g>
    </svg>
  `;
    syncVehicleConditionLayoutControls();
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
function normalizeVehicleConditionMap(input) {
    const source = parseJsonObjectMaybe(input);
    const out = {};
    for (const part of VEHICLE_CONDITION_PARTS) {
        const normalizedStatus = normalizeVehicleConditionStatusKey(source[part.key]);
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
    const source = parseJsonObjectMaybe(input);
    const partsSource = parseJsonObjectMaybe(source.parts || source.layout || source.offsets || source);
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
            const partSource = parseJsonObjectMaybe(rawPart);
            x = normalizeVehicleConditionLayoutOffset(partSource.x ?? partSource.dx ?? 0);
            y = normalizeVehicleConditionLayoutOffset(partSource.y ?? partSource.dy ?? 0);
        }
        out[part.key] = { x, y };
    }
    return out;
}
function serializeVehicleConditionLayout(input) {
    const layout = normalizeVehicleConditionLayout(input);
    const out = {};
    for (const part of VEHICLE_CONDITION_PARTS) {
        const row = layout[part.key] || { x: 0, y: 0 };
        out[part.key] = {
            x: normalizeVehicleConditionLayoutOffset(row.x),
            y: normalizeVehicleConditionLayoutOffset(row.y),
        };
    }
    return out;
}
function normalizeVehicleConditionLayoutStep(input) {
    const value = Number(input);
    if (!Number.isFinite(value))
        return 1;
    const rounded = Math.round(value);
    if (rounded < 1)
        return 1;
    if (rounded > VEHICLE_CONDITION_LAYOUT_MAX_STEP)
        return VEHICLE_CONDITION_LAYOUT_MAX_STEP;
    return rounded;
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
function normalizeVehicleConditionScalePercentInput(input) {
    const value = Number(input);
    if (!Number.isFinite(value))
        return VEHICLE_CONDITION_SCALE_DEFAULT;
    const asScale = value / 100;
    return normalizeVehicleConditionScale(asScale);
}
function setVehicleConditionPartOffset(partKey, x, y) {
    const nextLayout = normalizeVehicleConditionLayout(state.auctionVehicleConditionLayout || {});
    nextLayout[partKey] = {
        x: normalizeVehicleConditionLayoutOffset(x),
        y: normalizeVehicleConditionLayoutOffset(y),
    };
    state.auctionVehicleConditionLayout = nextLayout;
}
function shiftVehicleConditionPartOffset(partKey, deltaX, deltaY) {
    const layout = normalizeVehicleConditionLayout(state.auctionVehicleConditionLayout || {});
    const current = layout[partKey] || { x: 0, y: 0 };
    setVehicleConditionPartOffset(partKey, current.x + Number(deltaX || 0), current.y + Number(deltaY || 0));
}
function syncVehicleConditionLayoutControls() {
    const select = elements.auctionVehicleConditionPartSelect;
    if (!select)
        return;
    if (select.options.length !== VEHICLE_CONDITION_PARTS.length) {
        select.innerHTML = VEHICLE_CONDITION_PARTS.map((part) => `<option value="${escapeHtml(part.key)}">${escapeHtml(part.label)}</option>`).join("");
    }
    let selectedPart = String(state.auctionVehicleConditionSelectedPart || "");
    if (!isVehicleConditionPartKey(selectedPart)) {
        selectedPart = VEHICLE_CONDITION_PARTS[0]?.key || "";
        state.auctionVehicleConditionSelectedPart = selectedPart;
    }
    if (select.value !== selectedPart) {
        select.value = selectedPart;
    }
    const step = normalizeVehicleConditionLayoutStep(state.auctionVehicleConditionStep);
    state.auctionVehicleConditionStep = step;
    if (elements.auctionVehicleConditionStepInput) {
        elements.auctionVehicleConditionStepInput.value = String(step);
    }
    const scale = normalizeVehicleConditionScale(state.auctionVehicleConditionScale);
    state.auctionVehicleConditionScale = scale;
    if (elements.auctionVehicleConditionScaleInput) {
        elements.auctionVehicleConditionScaleInput.value = String(Math.round(scale * 100));
    }
    const layout = normalizeVehicleConditionLayout(state.auctionVehicleConditionLayout || {});
    state.auctionVehicleConditionLayout = layout;
    const row = isVehicleConditionPartKey(selectedPart) ? layout[selectedPart] || { x: 0, y: 0 } : { x: 0, y: 0 };
    if (elements.auctionVehicleConditionOffsetXInput) {
        elements.auctionVehicleConditionOffsetXInput.value = String(normalizeVehicleConditionLayoutOffset(row.x));
    }
    if (elements.auctionVehicleConditionOffsetYInput) {
        elements.auctionVehicleConditionOffsetYInput.value = String(normalizeVehicleConditionLayoutOffset(row.y));
    }
}
async function persistVehicleConditionLayout(silent = false) {
    if (state.auctionVehicleConditionLayoutSaving)
        return;
    state.auctionVehicleConditionLayoutSaving = true;
    try {
        const data = await apiFetch("/api/admin/vehicle-condition-layout", {
            method: "POST",
            body: {
                layout: serializeVehicleConditionLayout(state.auctionVehicleConditionLayout),
                scale: normalizeVehicleConditionScale(state.auctionVehicleConditionScale),
            },
        });
        state.auctionVehicleConditionLayout = normalizeVehicleConditionLayout(data.layout || {});
        state.auctionVehicleConditionScale = normalizeVehicleConditionScale(data.scale);
        renderAuctionVehicleConditionMap();
        syncVehicleConditionLayoutControls();
        if (!silent) {
            setStatus("Kaporta sema konumlari kaydedildi.", "ok");
        }
    }
    catch (error) {
        console.error(error);
        if (!silent) {
            setStatus(error?.message || "Kaporta sema konumlari kaydedilemedi.", "error");
        }
    }
    finally {
        state.auctionVehicleConditionLayoutSaving = false;
    }
}
function queueVehicleConditionLayoutAutosave() {
    if (state.auctionVehicleConditionLayoutSaveTimer) {
        window.clearTimeout(state.auctionVehicleConditionLayoutSaveTimer);
    }
    state.auctionVehicleConditionLayoutSaveTimer = window.setTimeout(async () => {
        state.auctionVehicleConditionLayoutSaveTimer = null;
        await persistVehicleConditionLayout(true);
    }, 450);
}
function setVehicleConditionPartStatus(partKey, status) {
    const nextMap = normalizeVehicleConditionMap(state.auctionVehicleConditionMap || {});
    nextMap[partKey] = status;
    state.auctionVehicleConditionMap = nextMap;
}
function normalizeVehicleConditionStatusKey(input) {
    const raw = String(input || "").trim();
    if (!raw)
        return null;
    const folded = raw
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    if (folded === "ORIGINAL" || folded === "ORIJINAL")
        return "ORIGINAL";
    if (folded === "LOCAL_PAINTED" ||
        folded === "LOKAL BOYALI" ||
        folded === "LOKALBOYALI") {
        return "LOCAL_PAINTED";
    }
    if (folded === "PAINTED" || folded === "BOYALI")
        return "PAINTED";
    if (folded === "CHANGED" || folded === "DEGISEN")
        return "CHANGED";
    return null;
}
function normalizeVehicleExpertiseMeta(input) {
    const source = parseJsonObjectMaybe(input);
    const structureSource = parseJsonObjectMaybe(source.structure || source.structural || {});
    const mechanicalSource = parseJsonObjectMaybe(source.mechanical || {});
    const tireSource = parseJsonObjectMaybe(source.tires || {});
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
        if (!normalized || normalized === VEHICLE_EXPERTISE_STRUCTURE_DEFAULT_STATUS)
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
        if (!normalized || normalized === VEHICLE_EXPERTISE_MECHANICAL_DEFAULT_STATUS)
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
    if (tireStatus && tireStatus !== VEHICLE_EXPERTISE_TIRE_DEFAULT_STATUS)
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
    if (folded === "ISLEMLI" ||
        folded === "ISLEM GORMUS" ||
        folded === "DUZELTILMIS" ||
        folded === "DUZELTME") {
        return "ISLEMLI";
    }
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
    if (folded === "BAKIM_GEREKLI" ||
        folded === "BAKIM GEREKLI" ||
        folded === "KONTROL_GEREKLI" ||
        folded === "KONTROL GEREKLI" ||
        folded === "BAKIM" ||
        folded === "KONTROL") {
        return "BAKIM_GEREKLI";
    }
    if (folded === "ONARIM_GEREKLI" ||
        folded === "ONARIM GEREKLI" ||
        folded === "ONARIM" ||
        folded === "ARIZALI" ||
        folded === "KACAK VAR" ||
        folded === "KACAK_VAR") {
        return "ONARIM_GEREKLI";
    }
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
    if (folded === "DEGISTIRILMELI" ||
        folded === "DEGISIM GEREKLI" ||
        folded === "CHANGE_REQUIRED") {
        return "DEGISTIRILMELI";
    }
    return null;
}
function isVehicleConditionPartKey(input) {
    return VEHICLE_CONDITION_PARTS.some((part) => part.key === input);
}
function normalizeAuctionImageList(input) {
    const values = parseJsonArrayMaybe(input);
    const out = [];
    for (const value of values) {
        const item = String(value || "").trim();
        if (!item)
            continue;
        if (!(item.startsWith("data:image/") || /^https?:\/\//i.test(item)))
            continue;
        out.push(item);
        if (out.length >= MAX_AUCTION_IMAGE_COUNT)
            break;
    }
    return out;
}
function normalizeUploadedFileList(input) {
    const values = parseJsonArrayMaybe(input);
    const out = [];
    for (const raw of values) {
        const obj = typeof raw === "object" && raw ? raw : {};
        const dataUrl = String(obj.dataUrl || obj.url || "").trim();
        if (!dataUrl)
            continue;
        if (!(dataUrl.startsWith("data:") || /^https?:\/\//i.test(dataUrl)))
            continue;
        const type = String(obj.type || "").trim().toLowerCase();
        const guessedType = type || (dataUrl.startsWith("data:application/pdf") ? "application/pdf" : "image/jpeg");
        const entry = {
            name: String(obj.name || "dosya").slice(0, 140),
            type: guessedType,
            size: Number(obj.size || 0),
            dataUrl,
        };
        out.push(entry);
        if (out.length >= MAX_AUCTION_FILE_COUNT)
            break;
    }
    return out;
}
function estimateStoredValueBytes(value) {
    const text = String(value || "").trim();
    if (!text)
        return 0;
    if (text.startsWith("data:"))
        return estimateDataUrlBytes(text);
    return Math.min(text.length, 4096);
}
function getGalleryTotalBytes(input) {
    const items = normalizeAuctionImageList(input);
    return items.reduce((sum, item) => sum + estimateStoredValueBytes(item), 0);
}
function getReportTotalBytes(input) {
    const files = normalizeUploadedFileList(input);
    return files.reduce((sum, item) => sum + estimateStoredValueBytes(item.dataUrl), 0);
}
function parseJsonArrayMaybe(input) {
    if (Array.isArray(input))
        return input;
    if (typeof input === "string") {
        const text = String(input || "").trim();
        if (!text)
            return [];
        if (text.startsWith("[")) {
            try {
                const parsed = JSON.parse(text);
                return Array.isArray(parsed) ? parsed : [];
            }
            catch {
                return [];
            }
        }
        return [text];
    }
    return [];
}
function parseJsonObjectMaybe(input) {
    if (input && typeof input === "object" && !Array.isArray(input))
        return input;
    if (typeof input === "string") {
        const text = String(input || "").trim();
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
    }
    return {};
}
function clearAuctionImageSelection() {
    state.auctionImageDataUrls = [];
    renderAuctionImageGallery();
}
async function readGenericFileAsDataUrl(file) {
    return await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(new Error("Dosya okunamadi."));
        reader.readAsDataURL(file);
    });
}
async function optimizeAuctionImage(file) {
    const image = await readImageFile(file);
    let width = image.naturalWidth || image.width || 1;
    let height = image.naturalHeight || image.height || 1;
    const largest = Math.max(width, height);
    if (largest > MAX_AUCTION_IMAGE_DIMENSION) {
        const ratio = MAX_AUCTION_IMAGE_DIMENSION / largest;
        width = Math.max(1, Math.round(width * ratio));
        height = Math.max(1, Math.round(height * ratio));
    }
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context)
        throw new Error("Tarayici gorsel isleme destegi vermiyor.");
    let bestDataUrl = "";
    let bestApproxSize = Number.POSITIVE_INFINITY;
    let currentWidth = width;
    let currentHeight = height;
    for (let scaleStep = 0; scaleStep < 6; scaleStep += 1) {
        canvas.width = currentWidth;
        canvas.height = currentHeight;
        context.clearRect(0, 0, currentWidth, currentHeight);
        context.drawImage(image, 0, 0, currentWidth, currentHeight);
        for (let quality = 0.9; quality >= 0.5; quality -= 0.1) {
            const dataUrl = canvas.toDataURL("image/jpeg", Number(quality.toFixed(2)));
            const approxSize = estimateDataUrlBytes(dataUrl);
            if (approxSize < bestApproxSize) {
                bestApproxSize = approxSize;
                bestDataUrl = dataUrl;
            }
            if (approxSize <= MAX_AUCTION_IMAGE_BYTES) {
                return dataUrl;
            }
        }
        currentWidth = Math.max(420, Math.round(currentWidth * 0.82));
        currentHeight = Math.max(320, Math.round(currentHeight * 0.82));
    }
    if (!bestDataUrl)
        throw new Error("Gorsel donusturulemedi.");
    return bestDataUrl;
}
async function readImageFile(file) {
    const objectUrl = URL.createObjectURL(file);
    try {
        return await new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = () => reject(new Error("Dosya gorsel olarak okunamadi."));
            image.src = objectUrl;
        });
    }
    finally {
        URL.revokeObjectURL(objectUrl);
    }
}
function estimateDataUrlBytes(dataUrl) {
    const body = String(dataUrl || "").split(",")[1] || "";
    return Math.ceil((body.length * 3) / 4);
}
function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0)
        return "0 B";
    if (bytes < 1024)
        return `${Math.round(bytes)} B`;
    if (bytes < 1024 * 1024)
        return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
function filterUsers(users, query) {
    if (!query)
        return users;
    return users.filter((user) => {
        const email = String(user.email || "").toLowerCase();
        const name = String(user.name || "").toLowerCase();
        return email.includes(query) || name.includes(query);
    });
}
function normalizeRole(role) {
    const value = String(role || "").toLowerCase();
    if (value === ROLE_ADMIN)
        return ROLE_ADMIN;
    if (value === ROLE_MANAGER)
        return ROLE_MANAGER;
    return ROLE_MEMBER;
}
function updateFormHeadings() {
    const isEditingAuction = String(elements.auctionIdInput.value || "").trim().length > 0;
    elements.auctionFormTitle.textContent = isEditingAuction ? "Ihale Duzenle" : "Ihale Ekle";
    elements.auctionSaveBtn.textContent = isEditingAuction ? "Guncelle" : "Kaydet";
}
let noticeTimer;
function setStatus(text, kind) {
    // Routine success messages do not occupy space in the workspace.
    if (!text || kind === "ok" || !kind)
        return;
    let notice = document.getElementById("adminNotice");
    if (!notice) {
        notice = document.createElement("div");
        notice.id = "adminNotice";
        document.body.appendChild(notice);
    }
    notice.className = `adminNotice ${kind}`;
    notice.setAttribute("role", kind === "error" ? "alert" : "status");
    notice.textContent = text;
    window.clearTimeout(noticeTimer);
    noticeTimer = window.setTimeout(() => notice?.remove(), kind === "error" ? 9000 : 5000);
}
async function safeAction(control, handler, options = {}) {
    const prevDisabled = control.disabled === true;
    control.classList.add("busy");
    control.disabled = true;
    try {
        await handler();
    }
    catch (error) {
        console.error(error);
        if (typeof options.onError === "function") {
            options.onError(error);
        }
        if (!options.suppressDefaultErrorStatus) {
            setStatus(error.message || "Islem sirasinda hata olustu.", "error");
        }
    }
    finally {
        control.disabled = prevDisabled;
        control.classList.remove("busy");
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
function formatAuctionStatus(status) {
    const value = String(status || "").toUpperCase();
    if (value === "ACTIVE")
        return "Yayında";
    if (value === "PASSIVE")
        return "Pasif";
    if (value === "ENDED")
        return "Sonlandırıldı";
    return value || "-";
}
function toDateTimeLocal(value) {
    if (!value)
        return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime()))
        return "";
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 16);
}
function toIsoFromDateTimeLocal(value) {
    if (!value)
        return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime()))
        return "";
    return date.toISOString();
}
function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}
function byId(id) {
    return document.getElementById(id);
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
        const error = new Error(data.error || `Istek basarisiz (${response.status})`);
        error.status = response.status;
        error.payload = data;
        error.path = path;
        throw error;
    }
    return data;
}
