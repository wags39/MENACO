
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
        region: "South/Central Asia",
        population: "38,346,720",
        religion: "Sunni",
        gdp: "60.803 billion"
    },
    {
        id: "bh",
        name: "Bahrain",
        region: "Gulf",
        population: "1,540,558",
        religion: "Muslim",
        gdp: "72.627 billion"
    },
    {
        id: "eg",
        name: "Egypt",
        region: "North Africa",
        population: "107,770,524",
        religion: "Sunni",
        gdp: "1.264 trillion"
    },
    {
        id: "ir",
        name: "Iran",
        region: "West Asia",
        population: "86,758,304",
        religion: "Shia",
        gdp: "1.319 trillion"
    },
    {
        id: "iq",
        name: "Iraq",
        region: "West Asia",
        population: "40,462,701",
        religion: "Shia",
        gdp: "390.165 billion"
    },
    {
        id: "il",
        name: "Israel",
        region: "Levant",
        population: "8,914,855",
        religion: "Jewish",
        gdp: "393.861 billion"
    },
    {
        id: "jo",
        name: "Jordan",
        region: "Levant",
        population: "10,998,531",
        religion: "Sunni",
        gdp: "102.822 billion"
    },
    {
        id: "lb",
        name: "Lebanon",
        region: "Levant",
        population: "5,331,203",
        religion: "Muslim",
        gdp: "72.577 billion"
    },
    {
        id: "ly",
        name: "Libya",
        region: "North Africa",
        population: "7,137,931",
        religion: "Sunni",
        gdp: "147.942 billion"
    },
    {
        id: "om",
        name: "Oman",
        region: "Gulf",
        population: "3,764,348",
        religion: "Muslim",
        gdp: "155.028 billion"
    },
    {
        id: "qa",
        name: "Qatar",
        region: "Gulf",
        population: "2,532,104",
        religion: "Muslim",
        gdp: "249.639 billion"
    },
    {
        id: "sa",
        name: "Saudi Arabia",
        region: "Gulf",
        population: "35,354,380",
        religion: "Sunni",
        gdp: "1.594 trillion"
    },
    {
        id: "sd",
        name: "Sudan",
        region: "North Africa",
        population: "47,958,856",
        religion: "Sunni",
        gdp: "168.98 billion"
    },
    {
        id: "sy",
        name: "Syria",
        region: "Levant",
        population: "21,563,800",
        religion: "Sunni",
        gdp: "50.28 billion"
    },
    {
        id: "tr",
        name: "Turkey",
        region: "West Asia",
        population: "83,047,706",
        religion: "Sunni",
        gdp: "2.668 trillion"
    },
    {
        id: "ae",
        name: "United Arab Emirates",
        region: "Gulf",
        population: "9,915,803",
        religion: "Muslim",
        gdp: "653.067 billion"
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

    populationStat.textContent = country.population;

    religionStat.textContent = country.religion;

    gdpStat.textContent = country.gdp;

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
