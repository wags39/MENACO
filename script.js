
"use strict";

/* =========================================
   MENACO COUNTRY DATA
   Legacy statistics retained from original
   MENACO dataset. Sources and years require
   verification before publication.
========================================= */

const countries = [
    {
        id: "af",
        name: "Afghanistan",
        officialName: "Afghanistan",
        deFactoAuthority: "Islamic Emirate of Afghanistan",
        capital: "Kabul",
        region: "South/Central Asia",
        isoCode: "AF",
        aliases: ["Islamic Emirate of Afghanistan"],
        legacyStatistics: {
            population: "49.47M",
            majorityReligion: "Sunni",
            gdp: "$83.238 billion"
        }
    },
    {
        id: "bh",
        name: "Bahrain",
        officialName: "Kingdom of Bahrain",
        capital: "Manama",
        region: "Gulf",
        isoCode: "BH",
        aliases: [],
        legacyStatistics: {
            population: "1.57M",
            majorityReligion: "Muslim",
            gdp: "$93.937 billion"
        }
    },
    {
        id: "eg",
        name: "Egypt",
        officialName: "Arab Republic of Egypt",
        capital: "Cairo",
        region: "North Africa",
        isoCode: "EG",
        aliases: [],
        legacyStatistics: {
            population: "112.87M",
            majorityReligion: "Sunni",
            gdp: "$1.958 trillion"
        }
    },
    {
        id: "ir",
        name: "Iran",
        officialName: "Islamic Republic of Iran",
        capital: "Tehran",
        region: "West Asia",
        isoCode: "IR",
        aliases: [],
        legacyStatistics: {
            population: "89.18M",
            majorityReligion: "Shia",
            gdp: "$1.486 trillion"
        }
    },
    {
        id: "iq",
        name: "Iraq",
        officialName: "Republic of Iraq",
        capital: "Baghdad",
        region: "West Asia",
        isoCode: "IQ",
        aliases: [],
        legacyStatistics: {
            population: "42.92M",
            majorityReligion: "Shia",
            gdp: "$585.887 billion"
        }
    },
    {
        id: "il",
        name: "Israel",
        officialName: "State of Israel",
        capital: "Jerusalem",
        capitalStatusNote: "Israel designates Jersualem as its capital; the city's international status remains disputed.",
        region: "Levant",
        isoCode: "IL",
        aliases: [],
        legacyStatistics: {
            population: "9.40M",
            majorityReligion: "Jewish",
            gdp: "$472.177 billion"
        }
    },
    {
        id: "jo",
        name: "Jordan",
        officialName: "Hashemite Kingdom of Jordan",
        capital: "Amman",
        region: "Levant",
        isoCode: "JO",
        aliases: [],
        legacyStatistics: {
            population: "11.31M",
            majorityReligion: "Sunni",
            gdp: "$109.986 billion"
        }
    },
    {
        id: "lb",
        name: "Lebanon",
        officialName: "Lebanese Republic",
        capital: "Beirut",
        region: "Levant",
        isoCode: "LB",
        aliases: [],
        legacyStatistics: {
            population: "5.36M",
            majorityReligion: "Muslim",
            gdp: "$65.415 billion"
        }
    },
    {
        id: "ly",
        name: "Libya",
        officialName: "State of Libya",
        capital: "Tripoli",
        region: "North Africa",
        isoCode: "LY",
        aliases: [],
        legacyStatistics: {
            population: "7.36M",
            majorityReligion: "Sunni",
            gdp: "$90.609 billion"
        }
    },
    {
        id: "om",
        name: "Oman",
        officialName: "Sultanate of Oman",
        capital: "Muscat",
        region: "Gulf",
        isoCode: "OM",
        aliases: [],
        legacyStatistics: {
            population: "3.97M",
            majorityReligion: "Muslim",
            gdp: "$193.591 billion"
        }
    },
    {
        id: "qa",
        name: "Qatar",
        officialName: "State of Qatar",
        capital: "Doha",
        region: "Gulf",
        isoCode: "QA",
        aliases: [],
        legacyStatistics: {
            population: "2.57M",
            majorityReligion: "Muslim",
            gdp: "$317.064 billion"
        }
    },
    {
        id: "sa",
        name: "Saudi Arabia",
        officialName: "Kingdom of Saudi Arabia",
        capital: "Riyadh",
        region: "Gulf",
        isoCode: "SA",
        aliases: ["KSA"],
        legacyStatistics: {
            population: "36.54M",
            majorityReligion: "Sunni",
            gdp: "$2.213 trillion"
        }
    },
    {
        id: "sd",
        name: "Sudan",
        officialName: "Republic of the Sudan",
        capital: "Khartoum",
        region: "North Africa",
        isoCode: "SD",
        aliases: [],
        legacyStatistics: {
            population: "50.47M",
            majorityReligion: "Sunni",
            gdp: "$94.42 billion"
        }
    },
    {
        id: "sy",
        name: "Syria",
        officialName: "Syrian Arab Republic",
        capital: "Damascus",
        region: "Levant",
        isoCode: "SY",
        aliases: [],
        legacyStatistics: {
            population: "24.26M",
            majorityReligion: "Sunni",
            gdp: "$98.858 billion"
        }
    },
    {
        id: "tr",
        name: "Türkiye",
        officialName: "Republic of Türkiye",
        capital: "Ankara",
        region: "West Asia",
        isoCode: "TR",
        aliases: [
            "Turkey",
            "Republic of Turkey"
        ],
        legacyStatistics: {
            population: "84.63M",
            majorityReligion: "Sunni",
            gdp: "$3.018 trillion"
        }
    },
    {
        id: "ae",
        name: "United Arab Emirates",
        officialName: "United Arab Emirates",
        capital: "Abu Dhabi",
        region: "Gulf",
        isoCode: "AE",
        aliases: ["UAE", "Emirates"],
        legacyStatistics: {
            population: "10.09M",
            majorityReligion: "Muslim",
            gdp: "$745.994 billion"
        }
    }
];

/* =========================================
   DOM ELEMENTS
========================================= */

const countryGrid = document.querySelector("#country-grid");

const overviewCountries = document.querySelector("#overview-countries");

const countrySearch = document.querySelector("#country-search");

const regionFilter = document.querySelector("#region-filter");

const countrySort = document.querySelector("#country-sort");

const clearFiltersButton = document.querySelector("#clear-filters");

const resultsCount = document.querySelector("#results-count");

const emptyState = document.querySelector("#empty-state");

const countryCount = document.querySelector("#country-count");

const selectedCountry = document.querySelector("#selected-country");

const populationStat = document.querySelector("#population-stat");

const religionStat = document.querySelector("#religion-stat");

const gdpStat = document.querySelector("#gdp-stat");

const resetButton = document.querySelector("#reset-button");

const modalBackdrop = document.querySelector("#modal-backdrop");

const aboutButton = document.querySelector("#about-button");

const closeModalButton = document.querySelector("#close-modal");

const modalDoneButton = document.querySelector("#modal-done");

const currentYear = document.querySelector("#current-year");

const breadcrumbCurrent = document.querySelector("#breadcrumb-current");

const navigationLinks = document.querySelectorAll(".nav-link[data-section]");

const pageSections = document.querySelectorAll(".page-section");


/* =========================================
   APPLICATION STATE
========================================= */

let selectedCountryId = null;


/* =========================================
   INITIALIZATION
========================================= */

function initializeApp() {

    currentYear.textContent = new Date().getFullYear();

    countryCount.textContent = countries.length;

    updateRegionFilterOptions();

    renderCountryDirectory();

    renderOverviewCountries();

    setupNavigation();

    setupSearch();

    setupModal();

    resetStatistics();

}

initializeApp();


/* =========================================
   COUNTRY DIRECTORY
========================================= */

function createCountryCard(country, preview = false) {

    const button = document.createElement("button");

    button.type = "button";

    button.className = preview
        ? "country-card country-card--preview"
        : "country-card";

    button.dataset.countryId = country.id;

    button.setAttribute(
        "aria-label",
        `Select ${country.name}, capital ${country.capital}`
    );

    if (country.id === selectedCountryId) {
        button.classList.add("selected");
        button.setAttribute("aria-pressed", "true");
    } else {
        button.setAttribute("aria-pressed", "false");
    }

    // Country identity section
    const identity = document.createElement("div");

    identity.className = "country-card__identity";

    // Country flag
    const flag = document.createElement("img");

    flag.className = "country-card__flag";

    flag.src =
        `https://flagcdn.com/w80/${country.isoCode.toLowerCase()}.png`;

    flag.alt = `Flag of ${country.name}`;

    flag.loading = "lazy";

    flag.width = 48;

    flag.height = 32;

    flag.addEventListener("error", () => {
        flag.hidden = true;
    });

    // Country name and official name
    const nameContainer = document.createElement("div");

    nameContainer.className = "country-card__names";

    const name = document.createElement("strong");

    name.className = "country-card__name";

    name.textContent = country.name;

    const officialName = document.createElement("span");

    officialName.className = "country-card__official-name";

    officialName.textContent =
        country.officialName || "Official name unavailable";

    nameContainer.append(name, officialName);

    identity.append(flag, nameContainer);

    // Country information
    const details = document.createElement("div");

    details.className = "country-card__details";

    const capital = document.createElement("span");

    capital.className = "country-card__capital";

    capital.textContent = `Capital: ${country.capital || "Not available"}`;

    const region = document.createElement("span");

    region.className = "country-card__region";

    region.textContent = country.region;

    details.append(capital, region);

    // Append card sections
    button.append(identity, details);

    // Preserve existing selection functionality
    button.addEventListener("click", () => {
        selectCountry(country.id);
    });

    return button;
}

function renderCountryDirectory() {

    const searchTerm = countrySearch.value
        .trim()
        .toLowerCase();

    const selectedRegion = regionFilter.value;

    const sortOption = countrySort.value;

    // Filter countries
    const filteredCountries = countries.filter(country => {

        const searchableValues = [
            country.name,
            country.officialName,
            country.capital,
            country.region,
            ...(country.aliases || [])
        ];

    const matchesSearch = searchableValues.some(value =>
        value && value.toLowerCase().includes(searchTerm)
    );

        const matchesRegion =
            selectedRegion === "all" ||
            country.region === selectedRegion;

        return matchesSearch && matchesRegion;

    });

    // Sort filtered countries
    filteredCountries.sort((a, b) => {

        switch (sortOption) {

            case "name-desc":
                return b.name.localeCompare(a.name);

            case "capital-asc":
                return (a.capital || "").localeCompare(
                    b.capital || ""
                );

            case "name-asc":
            default:
                return a.name.localeCompare(b.name);

        }

    });

    // Render country cards
    countryGrid.replaceChildren();

    filteredCountries.forEach(country => {

        const card = createCountryCard(country);

        countryGrid.appendChild(card);

    });

    // Update result count
    resultsCount.textContent =
        `Showing ${filteredCountries.length} of ${countries.length} countries`;

    // Update active-region indicator
    // Update active-region indicator
    const activeRegionFilter =
        document.getElementById("active-region-filter");

    if (activeRegionFilter) {

        if (selectedRegion === "all") {

            activeRegionFilter.textContent = "Showing all regions";

    } else {

        activeRegionFilter.textContent =
            `Active region: ${selectedRegion}`;

    }

}

    // Display empty state when necessary
    emptyState.classList.toggle(
        "hidden",
        filteredCountries.length !== 0
    );

}

    function clearDirectoryFilters() {

    // Clear search
    countrySearch.value = "";

    // Reset region
    regionFilter.value = "all";

    // Reset sorting
    countrySort.value = "name-asc";

    // Refresh directory
    renderCountryDirectory();

}


function updateRegionFilterOptions() {

    const selectedRegion = regionFilter.value;

    const regionOptions = [
        "North Africa",
        "Levant",
        "Gulf",
        "West Asia",
        "South/Central Asia"
    ];

    // Count countries in each region
    const regionCounts = {};

    countries.forEach(country => {
        regionCounts[country.region] =
            (regionCounts[country.region] || 0) + 1;
    });

    // Update dropdown labels
    regionFilter.replaceChildren();

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = `All regions (${countries.length})`;

    regionFilter.appendChild(allOption);

    regionOptions.forEach(region => {

        const option = document.createElement("option");

        option.value = region;
        option.textContent =
            `${region} (${regionCounts[region] || 0})`;

        regionFilter.appendChild(option);

    });

    // Preserve the selected region
    regionFilter.value = selectedRegion;

}


/* =========================================
   OVERVIEW COUNTRY PREVIEW
========================================= */

function renderOverviewCountries() {

    overviewCountries.replaceChildren();

    const previewCountries = countries.slice(0, 8);

    previewCountries.forEach(country => {

        const card = createCountryCard(country, true);

        overviewCountries.appendChild(card);

    });

}


/* =========================================
   COUNTRY SEARCH AND FILTERS
========================================= */

function setupSearch() {

    countrySearch.addEventListener(
        "input",
        renderCountryDirectory
    );

    regionFilter.addEventListener(
        "change",
        renderCountryDirectory
    );

    countrySort.addEventListener(
        "change",
        renderCountryDirectory
    );

    clearFiltersButton.addEventListener(
        "click",
        clearDirectoryFilters
    );

}


/* =========================================
   COUNTRY SELECTION
========================================= */

function selectCountry(countryId) {

    const country = countries.find(
        item => item.id === countryId
    );

    if (!country) {
        console.error("Country not found:", countryId);
        return;
    }

    selectedCountryId = country.id;

    selectedCountry.textContent = country.name;

    populationStat.textContent = country.legacyStatistics.population;

    religionStat.textContent = country.legacyStatistics.majorityReligion;

    gdpStat.textContent = country.legacyStatistics.gdp;

    renderCountryDirectory();

    renderOverviewCountries();

    navigateToSection("statistics");

}


/* =========================================
   RESET STATISTICS
========================================= */

function resetStatistics() {

    selectedCountryId = null;

    selectedCountry.textContent = "No country selected";

    populationStat.textContent = "—";

    religionStat.textContent = "—";

    gdpStat.textContent = "—";

    renderCountryDirectory();

    renderOverviewCountries();

}

resetButton.addEventListener("click", resetStatistics);


/* =========================================
   APPLICATION NAVIGATION
========================================= */

function navigateToSection(sectionId) {

    const targetSection = document.getElementById(sectionId);

    if (!targetSection || !targetSection.classList.contains("page-section")) {
        return;
    }

    pageSections.forEach(section => {

        section.classList.add("hidden");

    });

    targetSection.classList.remove("hidden");

    navigationLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.dataset.section === sectionId
        );

    });

    const activeLink = document.querySelector(
        `.nav-link[data-section="${sectionId}"]`
    );

    breadcrumbCurrent.textContent =
        activeLink ? activeLink.textContent.trim() :
        sectionId.charAt(0).toUpperCase() + sectionId.slice(1);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function setupNavigation() {

    navigationLinks.forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            navigateToSection(link.dataset.section);

        });

    });


    document.querySelectorAll("[data-navigate]").forEach(button => {

        button.addEventListener("click", () => {

            navigateToSection(button.dataset.navigate);

        });

    });

}


/* =========================================
   ABOUT MODAL
========================================= */

function openModal() {

    modalBackdrop.classList.remove("hidden");

    closeModalButton.focus();

}

function closeModal() {

    modalBackdrop.classList.add("hidden");

    aboutButton.focus();

}

function setupModal() {

    aboutButton.addEventListener("click", openModal);

    closeModalButton.addEventListener("click", closeModal);

    modalDoneButton.addEventListener("click", closeModal);

    modalBackdrop.addEventListener("click", event => {

        if (event.target === modalBackdrop) {
            closeModal();
        }

    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            !modalBackdrop.classList.contains("hidden")
        ) {
            closeModal();
        }

    });

}


/* =========================================
   INITIAL PAGE STATE
========================================= */

navigateToSection("overview");
