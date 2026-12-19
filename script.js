

 // ==========================================
 // 1. بيانات المتاجر والفروع
 // ==========================================

const specialStoreBranches = {

    othaim: [
        "العثيم حي 5000",
        "العثيم الدينوري",
        "العثيم شارع الأمير سلطان",
        "العثيم شارع الستين",
        "العثيم شارع الملك عبدالله",
        "العثيم شارع عمرو بن العاص",
        "العثيم العزيزية",
        "العثيم حي الصفاء",
        "العثيم حي التلال"
    ],

    panda: [
        "بنده الخالدية",
        "بنده المكان مول",
        "بنده مدينة الملك خالد العسكرية"
    ]

};


// ==========================================
// 2. إنشاء بيانات فروع بنده
// ==========================================

const pandaBranches = [
    {
        name: "بنده الخالدية",
        address: "حي الخالدية",
        location: "",
        lat: 28.4083713,
        lng: 45.9578588,
        departments: [
            {
                name: "المواد الغذائية",
                hasOffers: true,
                offers: [
                    {
                        name: "حليب المراعي",
                        oldPrice: 8.95,
                        newPrice: 6.95,
                        endDate: "2026-12-20",
                        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300"
                    },
                    {
                        name: "زيت عافية",
                        oldPrice: 14.95,
                        newPrice: 11.95,
                        endDate: "2026-12-20",
                        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300"
                    }
                ]
            }
        ]
    },
    {
        name: "بنده المكان مول",
        address: "حي النايفية",
        location: "",
        lat: 28.3580208,
        lng: 45.9622781,
        departments: [
            {
                name: "المواد الغذائية",
                hasOffers: true,
                offers: [
                    {
                        name: "حليب المراعي",
                        oldPrice: 8.95,
                        newPrice: 7.50,
                        endDate: "2026-12-20",
                        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300"
                    },
                    {
                        name: "أرز صن وايت",
                        oldPrice: 25.95,
                        newPrice: 19.95,
                        endDate: "2026-12-20",
                        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300"
                    }
                ]
            }
        ]
    },
    {
        name: "بنده مدينة الملك خالد العسكرية",
        address: "مدينة الملك خالد العسكرية",
        location: "",
        lat: 27.9953897,
        lng: 45.5589160,
        departments: [
            {
                name: "المواد الغذائية",
                hasOffers: true,
                offers: [
                    {
                        name: "حليب المراعي",
                        oldPrice: 8.95,
                        newPrice: 8.00,
                        endDate: "2026-12-20",
                        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300"
                    }
                ]
            }
        ]
    }
];


// ==========================================
// 3. إنشاء بيانات فروع العثيم
// ==========================================

const othaimBranches = specialStoreBranches.othaim.map(function(name) {

    return {
        name: name,
        address: "لم يحدد الحي بعد",
        location: "",
        departments: [
            {
                name: "الخضروات والفواكه",
                hasOffers: false,
                offers: []
            },
            {
                name: "المنظفات",
                hasOffers: false,
                offers: []
            },
            {
                name: "المواد الغذائية",
                hasOffers: false,
                offers: []
            },
            {
                name: "اللحوم والدواجن",
                hasOffers: false,
                offers: []
            }
        ]
    };

});


// ==========================================
// 4. عروض العثيم التجريبية
// ==========================================

// الفرع الأول

othaimBranches[0].departments[0].offers = [
    {
        name: "طماطم",
        oldPrice: 8.95,
        newPrice: 5.95,
        endDate: "2026-12-20",
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300"
    },
    {
        name: "خيار",
        oldPrice: 7.95,
        newPrice: 4.95,
        endDate: "2026-12-20",
        image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=300"
    }
];

othaimBranches[0].departments[0].hasOffers = true;


// الفرع الثاني

othaimBranches[1].departments[0].offers = [
    {
        name: "طماطم",
        oldPrice: 8.95,
        newPrice: 4.95,
        endDate: "2026-12-20",
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300"
    }
];

othaimBranches[1].departments[0].hasOffers = true;


// عروض الفرع الثالث

othaimBranches[2].departments[0].offers = [
    {
        name: "طماطم",
        oldPrice: 8.95,
        newPrice: 6.50,
        endDate: "2026-12-20",
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300"
    },
    {
        name: "خيار",
        oldPrice: 7.95,
        newPrice: 6.95,
        endDate: "2026-12-20",
        image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=300"
    }
];

othaimBranches[2].departments[0].hasOffers = true;

// ==========================================
// 5. بيانات المتجر الحالي
// ==========================================

let currentStore = "";
let currentBranches = [];
let userLatitude = null;
let userLongitude = null;


// ==========================================
// 6. التنقل بين الصفحات
// ==========================================

function showPage(page) {

    document.querySelector("main").style.display = "none";

    document.getElementById("storePage").style.display = "none";

    document.getElementById("specialOfferPage").style.display = "none";

    document.getElementById("favoritesPage").style.display = "none";

    if (page === "home") {
        document.querySelector("main").style.display = "block";
    }

    if (page === "store") {
        document.getElementById("storePage").style.display = "block";
    }

    if (page === "special") {
        document.getElementById("specialOfferPage").style.display = "block";
    }

    if (page === "favorites") {
        document.getElementById("favoritesPage").style.display = "block";
    }
}


// ==========================================
// 7. فتح المتاجر من الصفحة الرئيسية
// ==========================================

document.querySelectorAll(".store-card").forEach(function(card) {

    card.addEventListener("click", function() {

        const name = card.querySelector("h3").textContent.trim();

        if (name.includes("بنده")) {
            openStore("panda");
        }

        else if (name.includes("العثيم")) {
            openStore("othaim");
        }

        else {
            alert("هذا المتجر سيتم إضافته لاحقًا.");
        }

    });

});


function openStore(store) {

    currentStore = store;

    showPage("store");

    document.getElementById("selectedBranchPage").style.display = "none";

    document.getElementById("storeBranches").style.display = "grid";

    if (store === "panda") {

        currentBranches = pandaBranches;

        document.getElementById("storeName").textContent = "بنده";

        getNearestPandaBranch();

        displayAllPandaBranches();

    }

    else if (store === "othaim") {

        currentBranches = othaimBranches;

        document.getElementById("storeName").textContent = "العثيم";

        document.getElementById("storeNearestBranch").innerHTML =
            "<p>اختر الفرع الذي ترغب في استكشاف عروضه.</p>";

        displayOthaimBranches();

    }

}


// ==========================================
// 8. عرض فروع بنده
// ==========================================

function displayAllPandaBranches() {

    const branchesDiv = document.getElementById("storeBranches");

    branchesDiv.innerHTML = pandaBranches.map(function(branch, index) {

        return `
            <div class="panda-branch-card">

                <h3>${branch.name}</h3>

                <p>📍 ${branch.address}</p>

                <p>🟢 توجد عروض تجريبية</p>

                <button onclick="openSelectedBranch(pandaBranches[${index}])">
                    عرض الفرع
                </button>

                <p>
                    <a href="https://www.google.com/maps/dir/?api=1&destination=${branch.lat},${branch.lng}"
                    target="_blank">
                    📍 الاتجاهات إلى الفرع
                    </a>
                </p>

            </div>
        `;

    }).join("");

}


// ==========================================
// 9. عرض فروع العثيم
// ==========================================

 

function displayOthaimBranches() {

    const branchesDiv = document.getElementById("storeBranches");

    // تحديد أن الفروع الحالية هي فروع العثيم
    currentBranches = othaimBranches;

    branchesDiv.style.display = "grid";

    branchesDiv.innerHTML = othaimBranches.map(function(branch, index) {

        const departmentsWithOffers = branch.departments.filter(function(department) {

            return department.hasOffers && department.offers.length > 0;

        });

        return `
            <div class="panda-branch-card">

                <h3>${branch.name}</h3>

                <p>📍 ${branch.address}</p>

                ${
                    departmentsWithOffers.length > 0
                    ? "<p>🟢 توجد عروض</p>"
                    : "<p>⚪ لا توجد عروض حاليًا</p>"
                }

                <button onclick="openSelectedBranch(othaimBranches[${index}])">
    عرض الفرع
</button>
            </div>
        `;

    }).join("");

}




// ==========================================



function openSelectedBranch(branchOrIndex) {

    let branch;

    if (typeof branchOrIndex === "number") {
        branch = currentBranches[branchOrIndex];
    } else {
        branch = branchOrIndex;
    }

    if (!branch) {
        alert("لم يتم العثور على الفرع");
        return;
    }

    const branchesDiv = document.getElementById("storeBranches");
    const selectedPage = document.getElementById("selectedBranchPage");

    // إخفاء قائمة الفروع
    branchesDiv.style.display = "none";

    // إظهار صفحة تفاصيل الفرع
    selectedPage.style.display = "block";
    selectedPage.style.backgroundColor = "yellow";

    // عرض اسم الفرع والحي
    document.getElementById("selectedBranchName").textContent = branch.name;

    document.getElementById("selectedBranchDistrict").textContent =
        "📍 " + (branch.address || "لم يتم تحديد الحي بعد");

    // جمع عروض الفرع
    const allOffers = branch.departments.flatMap(function(department) {
        return department.offers || [];
    });

    // عرض العروض
    document.getElementById("storeOffers").innerHTML =
        allOffers.length > 0
            ? allOffers.map(function(offer) {
                return createOfferCard(offer);
            }).join("")
            : "<h3>⚪ لا توجد عروض حاليًا في هذا الفرع</h3>";

// مقارنة أسعار منتجات الفرع مع بقية الفروع

const comparisonDiv = document.getElementById("branchPriceComparison");

const uniqueProducts = [
    ...new Map(allOffers.map(function(offer) {
        return [offer.name, offer];
    })).values()
];

comparisonDiv.innerHTML = uniqueProducts.map(function(offer) {

    const prices = currentBranches.flatMap(function(currentBranch) {

        return currentBranch.departments.flatMap(function(department) {

            return (department.offers || [])
                .filter(function(item) {
                    return item.name === offer.name;
                })
                .map(function(item) {
                    return {
                        branchName: currentBranch.name,
                        price: Number(item.newPrice)
                    };
                });

        });

    }).filter(function(item) {
        return Number.isFinite(item.price);
    }).sort(function(a, b) {
        return a.price - b.price;
    });

    if (prices.length === 0) {
        return "";
    }

    return `
        <div class="special-product-card">

            <h3>${offer.name}</h3>

            <div class="cheapest-price">
                🏆 أقل سعر: ${prices[0].price.toFixed(2)} ر.س
            </div>

            ${prices.map(function(item, index) {

                return `
                    <div class="special-branch-row ${index === 0 ? "cheapest-branch" : ""}">

                        <span>${item.branchName}</span>

                        <strong>${item.price.toFixed(2)} ر.س</strong>

                    </div>
                `;

            }).join("")}

        </div>
    `;

}).join("") || "<p>لا توجد أسعار للمقارنة حاليًا.</p>";

}




// ==========================================
// 11. العودة إلى الفروع
// ==========================================

document.getElementById("backToBranches").addEventListener("click", function() {

    document.getElementById("selectedBranchPage").style.display = "none";

   document.getElementById("storeBranches").style.display = "grid";

});


// العودة للرئيسية من صفحة المتجر

document.getElementById("backBtn").addEventListener("click", function() {

    showPage("home");

});


// ==========================================
// 12. تحديد أقرب فرع لبنده
// ==========================================

function getNearestPandaBranch() {

    const nearestDiv = document.getElementById("storeNearestBranch");

    if (userLatitude !== null && userLongitude !== null) {
        showNearestPandaBranch();
        return;
    }

    nearestDiv.innerHTML = "<p>اضغط على تحديد موقعي لمعرفة أقرب فرع.</p>";

}


function showNearestPandaBranch() {

    let nearestBranch = null;
    let shortestDistance = Infinity;

    pandaBranches.forEach(function(branch) {

        const distance = calculateDistance(
            userLatitude,
            userLongitude,
            branch.lat,
            branch.lng
        );

        if (distance < shortestDistance) {
            shortestDistance = distance;
            nearestBranch = branch;
        }

    });

    document.getElementById("storeNearestBranch").innerHTML = `

        <div class="panda-branch-card">

            <h3>${nearestBranch.name}</h3>

            <p>📍 ${nearestBranch.address}</p>

            <p>المسافة التقريبية: ${shortestDistance.toFixed(2)} كم</p>

            <button onclick="openSelectedBranch(pandaBranches[${pandaBranches.indexOf(nearestBranch)}])">
                عرض الفرع
            </button>

        </div>

    `;

}


function calculateDistance(lat1, lon1, lat2, lon2) {

    const R = 6371;

    const dLat = (lat2 - lat1) * Math.PI / 180;

    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;

}


// زر تحديد الموقع

document.getElementById("locationBtn").addEventListener("click", function() {

    if (!navigator.geolocation) {
        alert("المتصفح لا يدعم تحديد الموقع.");
        return;
    }

    navigator.geolocation.getCurrentPosition(

        function(position) {

            userLatitude = position.coords.latitude;

            userLongitude = position.coords.longitude;

            showNearestPandaBranch();

            alert("تم تحديد موقعك بنجاح.");

        },

        function() {

            alert("تعذر تحديد موقعك. تأكد من السماح بالوصول للموقع.");

        }

    );

});


// ==========================================
// 13. نظام المفضلة
// ==========================================

let favoriteOffers = JSON.parse(localStorage.getItem("favoriteOffers")) || [];


function toggleFavorite(offer) {

    const exists = favoriteOffers.some(function(item) {
        return item.name === offer.name;
    });

    if (exists) {

        favoriteOffers = favoriteOffers.filter(function(item) {
            return item.name !== offer.name;
        });

    }

    else {

        favoriteOffers.push(offer);

    }

    localStorage.setItem("favoriteOffers", JSON.stringify(favoriteOffers));

    displayFavoriteOffers();

    refreshCurrentBranchOffers();

}


function displayFavoriteOffers() {

    const favoritesDiv = document.getElementById("favoriteOffersList");

    if (favoriteOffers.length === 0) {

        favoritesDiv.innerHTML = "<p>لم تضف أي عروض للمفضلة حتى الآن.</p>";

        return;

    }

    favoritesDiv.innerHTML = favoriteOffers.map(function(offer) {

        return createOfferCard(offer, true);

    }).join("");

}


function removeFavorite(name) {

    favoriteOffers = favoriteOffers.filter(function(offer) {
        return offer.name !== name;
    });

    localStorage.setItem("favoriteOffers", JSON.stringify(favoriteOffers));

    displayFavoriteOffers();

    refreshCurrentBranchOffers();

}


function refreshCurrentBranchOffers() {

    const selectedPage = document.getElementById("selectedBranchPage");

    if (selectedPage.style.display === "block") {

        const branchName = document.getElementById("selectedBranchName").textContent;

        const branch = currentBranches.find(function(item) {
            return item.name === branchName;
        });

        if (branch) {
            openSelectedBranch(branch);
        }

    }

}


// ==========================================
// 14. تصميم بطاقة العرض
// ==========================================


function createOfferCard(offer, favoritePage = false) {

    const isFavorite = favoriteOffers.some(function(item) {
        return item.name === offer.name;
    });

    const oldPrice = Number(offer.oldPrice);
    const newPrice = Number(offer.newPrice);

    const hasDiscount =
        oldPrice > 0 &&
        newPrice >= 0 &&
        oldPrice > newPrice;

    const discountPercentage = hasDiscount
        ? Math.round(((oldPrice - newPrice) / oldPrice) * 100)
        : 0;

    const saving = hasDiscount
        ? (oldPrice - newPrice).toFixed(2)
        : "0.00";

    return `
        <div class="offer-card">

            <div class="offer-image-container">
                <img
                    class="offer-image"
                    src="${offer.image}"
                    alt="${offer.name}"
                >
            </div>

            ${hasDiscount ? `
                <span class="offer-discount">
                    خصم ${discountPercentage}%
                </span>
            ` : ""}

            <h3 class="offer-name">${offer.name}</h3>

            <p class="offer-old-price">
                السعر السابق:
                <del>${offer.oldPrice} ر.س</del>
            </p>

            <h3 class="offer-price">
                ${offer.newPrice} ر.س
            </h3>

            ${hasDiscount ? `
                <p class="offer-saving">
                    وفرت ${saving} ر.س
                </p>
            ` : ""}

            <p class="offer-expiry">
                ⏳ ينتهي العرض: ${offer.endDate}
            </p>

            ${
                favoritePage
                ? `<button onclick="removeFavorite('${offer.name}')">
                    إزالة من المفضلة ❤️
                   </button>`
                : `<button onclick='toggleFavorite(${JSON.stringify(offer).replace(/'/g, "&#39;")})'>
                    ${isFavorite ? "❤️ إزالة من المفضلة" : "♡ أضف للمفضلة"}
                   </button>`
            }

        </div>
    `;
}



// فتح صفحة المفضلة

document.getElementById("favoritesBtn").addEventListener("click", function() {

    showPage("favorites");

    displayFavoriteOffers();

});


document.getElementById("backFromFavorites").addEventListener("click", function() {

    showPage("home");

});


// ==========================================
// 15. نظام Special Offer
// ==========================================


let specialOfferCurrentBranches = [];

function openSpecialStore(store) {

    document.getElementById("specialOfferStores").style.display = "none";
    document.getElementById("specialOfferStoreDetails").style.display = "block";

    const branches =
        store === "othaim" ? othaimBranches : pandaBranches;

    specialOfferCurrentBranches = branches;

    document.getElementById("specialOfferStoreName").textContent =
        store === "othaim" ? "العثيم" : "بنده";

    const branchList = document.getElementById("specialOfferBranchList");

    branchList.innerHTML = branches.map(function(branch, index) {

        const offers = (branch.departments || []).flatMap(function(department) {
            return department.offers || [];
        });

        return `
            <div class="panda-branch-card"
                 onclick="openSpecialOfferBranch(${index})"
                 style="cursor: pointer;">

                <h3>${branch.name}</h3>

                <p>📍 ${branch.address}</p>

                <p>عدد العروض: ${offers.length}</p>

            </div>
        `;

    }).join("");

    displaySpecialOfferProducts([
    ...pandaBranches,
    ...othaimBranches
]);
}



function backToSpecialStores() {

    document.getElementById("specialOfferStoreDetails").style.display = "none";

    document.getElementById("specialOfferStores").style.display = "block";

    document.getElementById("specialOfferResults").innerHTML = "";

    document.getElementById("specialOfferSearch").value = "";

}



function displaySpecialOfferProducts(branches) {

    const allOffers = [];

    branches.forEach(function(branch) {

        branch.departments.forEach(function(department) {

            department.offers.forEach(function(offer) {

                allOffers.push({
                    ...offer,
                    branchName: branch.name
                });

            });

        });

    });

    const products = [...new Set(allOffers.map(function(offer) {
        return offer.name;
    }))];

    document.getElementById("specialOfferResults").innerHTML =
        products.map(function(name) {

            const matchingOffers = allOffers
                .filter(function(offer) {
                    return offer.name === name;
                })
                .sort(function(a, b) {
                    return a.newPrice - b.newPrice;
                });

            const cheapest = matchingOffers[0];

            return `
                <div class="special-product-card">

                    <h3>${name}</h3>

                    <div class="cheapest-price">
                        🏆 أقل سعر: ${cheapest.newPrice} ر.س
                    </div>

                    <p class="special-product-subtitle">
                        الأسعار حسب الفروع
                    </p>

                    <div class="special-product-branches">

                        ${matchingOffers.map(function(offer, index) {

                            return `
                                <div class="special-branch-row ${index === 0 ? "cheapest-branch" : ""}">

                                    <span>${offer.branchName}</span>

                                    <strong>${offer.newPrice} ر.س</strong>

                                </div>
                            `;

                        }).join("")}

                    </div>

                </div>
            `;

        }).join("");

}



// البحث عن منتج داخل Special Offer



// البحث في مقارنة أسعار Special Offer

document.getElementById("specialOfferSearch").addEventListener("input", function() {

    const search = this.value.trim().toLowerCase();
    console.log("البحث يعمل:", search);
    const results = document.getElementById("specialOfferResults");

    const cards = results.querySelectorAll(".special-product-card");

    cards.forEach(function(card) {

        const productName = card.querySelector("h3").textContent.toLowerCase();

        card.style.display = productName.includes(search) ? "" : "none";

    });

});


    



// زر Special Offer

document.getElementById("specialOfferBtn").addEventListener("click", function() {

    showPage("special");

    document.getElementById("specialOfferStores").style.display = "block";

    document.getElementById("specialOfferStoreDetails").style.display = "none";

});


// العودة من Special Offer

document.getElementById("backFromSpecialOffer").addEventListener("click", function() {

    showPage("home");

});


// ==========================================
// 16. البحث في الصفحة الرئيسية
// ==========================================

document.getElementById("searchInput").addEventListener("input", function() {

    const search = this.value.trim().toLowerCase();

    document.querySelectorAll(".store-card").forEach(function(card) {

        const name = card.textContent.toLowerCase();

        card.style.display = name.includes(search) ? "block" : "none";

    });

});


// ==========================================
// 17. التنقل السفلي
// ==========================================

const navItems = document.querySelectorAll(".bottom-nav span");

navItems.forEach(function(item) {

    item.addEventListener("click", function() {

        const name = item.textContent.trim();

        if (name.includes("الرئيسية")) {
            showPage("home");
        }

        else if (name.includes("المتاجر")) {
            showPage("home");

            document.querySelector(".stores-section").scrollIntoView({
                behavior: "smooth"
            });
        }

        else if (name.includes("البحث")) {

            showPage("home");

            document.getElementById("searchInput").focus();

        }

        else if (name.includes("Special Offer")) {

            showPage("special");

            document.getElementById("specialOfferStores").style.display = "block";

            document.getElementById("specialOfferStoreDetails").style.display = "none";

        }

        else if (name.includes("المفضلة")) {

            showPage("favorites");

            displayFavoriteOffers();

        }

    });

});


// ==========================================
// 18. عرض العروض التجريبية في الصفحة الرئيسية
// ==========================================

function displayHomeOffers() {

    const allOffers = [];

    pandaBranches.forEach(function(branch) {

        branch.departments.forEach(function(department) {

            department.offers.forEach(function(offer) {

                allOffers.push(offer);

            });

        });

    });

    othaimBranches.forEach(function(branch) {

        branch.departments.forEach(function(department) {

            department.offers.forEach(function(offer) {

                allOffers.push(offer);

            });

        });

    });

    document.getElementById("offersList").innerHTML = allOffers.slice(0, 6).map(function(offer) {

        return createOfferCard(offer);

    }).join("");

}


// ==========================================
// 19. تشغيل المشروع
// ==========================================

displayHomeOffers();

displayFavoriteOffers();

showPage("home");


function openSpecialOfferBranch(index) {

    const branch = specialOfferCurrentBranches[index];

    if (!branch) {
        alert("لم يتم العثور على الفرع");
        return;
    }

    const branchList = document.getElementById("specialOfferBranchList");
    const searchInput = document.getElementById("specialOfferSearch");
    const results = document.getElementById("specialOfferResults");

    // إخفاء قائمة الفروع والبحث
    branchList.style.display = "none";
    branchList.previousElementSibling.style.display = "none";

    searchInput.style.display = "none";
    searchInput.previousElementSibling.style.display = "none";

    // جمع عروض الفرع
    const allOffers = (branch.departments || []).flatMap(function(department) {
        return department.offers || [];
    });

    // عرض تفاصيل الفرع وعروضه
    results.style.display = "block";

    results.innerHTML = `
        <button onclick="backToSpecialOfferBranches()">
            ← العودة للفروع
        </button>

        <h2>${branch.name}</h2>

        <p>📍 ${branch.address}</p>

        ${
            allOffers.length > 0
                ? allOffers.map(function(offer) {
                    return createOfferCard(offer);
                }).join("")
                : "<h3>لا توجد عروض حاليًا في هذا الفرع</h3>"
        }
    `;
}

function backToSpecialOfferBranches() {

    const branchList = document.getElementById("specialOfferBranchList");
    const searchInput = document.getElementById("specialOfferSearch");
    const results = document.getElementById("specialOfferResults");

    branchList.style.display = "grid";
    branchList.previousElementSibling.style.display = "block";

    searchInput.style.display = "block";
    searchInput.previousElementSibling.style.display = "block";

    results.innerHTML = "";

    displaySpecialOfferProducts(specialOfferCurrentBranches);
}
if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("./service-worker.js")
            .then(function () {
                console.log("Special Offer App Ready");
            })
            .catch(function (error) {
                console.log("Service Worker Error:", error);
            });
    });
}


