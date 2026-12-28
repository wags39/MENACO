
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
        officialName: null,
        capital: null,
        region: "South/Central Asia",
        isoCode: "AF",
        legacyStatistics: {
            population: "49.47M",
            majorityReligion: "Sunni",
            gdp: "$83.238 billion"
        }
    },
    {
        id: "bh",
        name: "Bahrain",
        officialName: null,
        capital: null,
        region: "Gulf",
        isoCode: "BH",
        legacyStatistics: {
            population: "1.57M",
            majorityReligion: "Muslim",
            gdp: "$93.937 billion"
        }
    },
    {
        id: "eg",
        name: "Egypt",
        officialName: null,
        capital: null,
        region: "North Africa",
        isoCode: "EG",
        legacyStatistics: {
            population: "112.87M",
            majorityReligion: "Sunni",
            gdp: "$1.958 trillion"
        }
    },
    {
        id: "ir",
        name: "Iran",
        officialName: null,
        capital: null,
        region: "West Asia",
        isoCode: "IR",
        legacyStatistics: {
            population: "89.18M",
            majorityReligion: "Shia",
            gdp: "$1.486 trillion"
        }
    },
    {
        id: "iq",
        name: "Iraq",
        officialName: null,
        capital: null,
        region: "West Asia",
        isoCode: "IQ",
        legacyStatistics: {
            population: "42.92M",
            majorityReligion: "Shia",
            gdp: "$585.887 billion"
        }
    },
    {
        id: "il",
        name: "Israel",
        officialName: null,
        capital: null,
        region: "Levant",
        isoCode: "IL",
        legacyStatistics: {
            population: "9.40M",
            majorityReligion: "Jewish",
            gdp: "$472.177 billion"
        }
    },
    {
        id: "jo",
        name: "Jordan",
        officialName: null,
        capital: null,
        region: "Levant",
        isoCode: "JO",
        legacyStatistics: {
            population: "11.31M",
            majorityReligion: "Sunni",
            gdp: "$109.986 billion"
        }
    },
    {
        id: "lb",
        name: "Lebanon",
        officialName: null,
        capital: null,
        region: "Levant",
        isoCode: "LB",
        legacyStatistics: {
            population: "5.36M",
            majorityReligion: "Muslim",
            gdp: "$65.415 billion"
        }
    },
    {
        id: "ly",
        name: "Libya",
        officialName: null,
        capital: null,
        region: "North Africa",
        isoCode: "LY",
        legacyStatistics: {
            population: "7.36M",
            majorityReligion: "Sunni",
            gdp: "$90.609 billion"
        }
    },
    {
        id: "om",
        name: "Oman",
        officialName: null,
        capital: null,
        region: "Gulf",
        isoCode: "OM",
        legacyStatistics: {
            population: "3.97M",
            majorityReligion: "Muslim",
            gdp: "$193.591 billion"
        }
    },
    {
        id: "qa",
        name: "Qatar",
        officialName: null,
        capital: null,
        region: "Gulf",
        isoCode: "QA",
        legacyStatistics: {
            population: "2.57M",
            majorityReligion: "Muslim",
            gdp: "$317.064 billion"
        }
    },
    {
        id: "sa",
        name: "Saudi Arabia",
        officialName: null,
        capital: null,
        region: "Gulf",
        isoCode: "SA",
        legacyStatistics: {
            population: "36.54M",
            majorityReligion: "Sunni",
            gdp: "$2.213 trillion"
        }
    },
    {
        id: "sd",
        name: "Sudan",
        officialName: null,
        capital: null,
        region: "North Africa",
        isoCode: "SD",
        legacyStatistics: {
            population: "50.47M",
            majorityReligion: "Sunni",
            gdp: "$94.42 billion"
        }
    },
    {
        id: "sy",
        name: "Syria",
        officialName: null,
        capital: null,
        region: "Levant",
        isoCode: "SY",
        legacyStatistics: {
            population: "24.26M",
            majorityReligion: "Sunni",
            gdp: "$98.858 billion"
        }
    },
    {
        id: "tr",
        name: "Turkey",
        officialName: null,
        capital: null,
        region: "West Asia",
        isoCode: "TR",
        legacyStatistics: {
            population: "84.63M",
            majorityReligion: "Sunni",
            gdp: "$3.018 trillion"
        }
    },
    {
        id: "ae",
        name: "United Arab Emirates",
        officialName: null,
        capital: null,
        region: "Gulf",
        isoCode: "AE",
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

    button.className = "country-card";

    button.dataset.countryId = country.id;

    button.setAttribute(
        "aria-label",
        `Select ${country.name}`
    );

    if (country.id === selectedCountryId) {
        button.classList.add("selected");
        button.setAttribute("aria-pressed", "true");
    } else {
        button.setAttribute("aria-pressed", "false");
    }

    const name = document.createElement("strong");

    name.textContent = country.name;

    const region = document.createElement("span");

    region.textContent = country.region;

    button.append(name, region);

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

    const filteredCountries = countries.filter(country => {

        const matchesSearch = country.name
            .toLowerCase()
            .includes(searchTerm);

        const matchesRegion =
            selectedRegion === "all" ||
            country.region === selectedRegion;

        return matchesSearch && matchesRegion;

    });

    countryGrid.replaceChildren();

    filteredCountries.forEach(country => {

        const card = createCountryCard(country);

        countryGrid.appendChild(card);

    });

    resultsCount.textContent =
        `Showing ${filteredCountries.length} of ${countries.length} countries`;

    emptyState.classList.toggle(
        "hidden",
        filteredCountries.length !== 0
    );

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
