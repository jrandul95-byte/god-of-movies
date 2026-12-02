// ========================================
// GOD OF MOVIES - MAIN JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // ====================================
    // SEARCH SYSTEM
    // ====================================

    const searchInput = document.getElementById("searchInput");
    const searchResults = document.getElementById("searchResults");

    if (searchInput && searchResults) {

        searchInput.addEventListener("input", function () {

            const search = this.value.toLowerCase().trim();

            searchResults.innerHTML = "";

            if (search === "") {
                searchResults.style.display = "none";
                return;
            }

            const cards = document.querySelectorAll(".movie-card");

            let found = 0;
            const seen = new Set();

            cards.forEach(function (card) {

                const titleElement = card.querySelector("h3");

                if (!titleElement) return;

                const title = titleElement.innerText.trim();

                if (
                    title.toLowerCase().includes(search) &&
                    !seen.has(title.toLowerCase())
                ) {

                    seen.add(title.toLowerCase());

                    const result = document.createElement("div");
                    result.className = "search-result";

                    const poster = card.querySelector("img");

                    if (poster) {

                        const img = document.createElement("img");
                        img.src = poster.src;
                        img.alt = title;

                        result.appendChild(img);

                    }

                    const name = document.createElement("h3");
                    name.innerText = title;

                    result.appendChild(name);

                    // OPEN MOVIE DETAILS PAGE

                    result.addEventListener("click", function () {

                        const movieData = new URLSearchParams();

                        movieData.set("title", title);

                        if (poster) {
                            movieData.set("poster", poster.src);
                        }

                        const description = card.querySelector("p");

                        movieData.set(
                            "info",
                            description
                                ? description.innerText
                                : "Movie information coming soon."
                        );

                        window.location.href =
                            "movie-details.html?" + movieData.toString();

                    });

                    searchResults.appendChild(result);

                    found++;

                }

            });

            if (found === 0) {

                const message = document.createElement("p");

                message.className = "no-results";
                message.innerText = "No Movies Found!";

                searchResults.appendChild(message);

            }

            searchResults.style.display = "block";

        });

    }


    // ====================================
    // CLOSE SEARCH RESULTS
    // ====================================

    document.addEventListener("click", function (event) {

        if (
            searchResults &&
            searchInput &&
            !searchResults.contains(event.target) &&
            event.target !== searchInput
        ) {

            searchResults.style.display = "none";

        }

    });


    // ====================================
    // DETAILS POPUP
    // ====================================

    window.showDetails = function (name) {

        const title = document.getElementById("detailsTitle");
        const box = document.getElementById("detailsBox");

        if (title && box) {

            title.innerText = name;
            box.style.display = "flex";

        }

    };


    window.closeDetails = function () {

        const box = document.getElementById("detailsBox");

        if (box) {
            box.style.display = "none";
        }

    };


    // ====================================
    // DARK / LIGHT MODE
    // ====================================

    window.toggleTheme = function () {

        document.body.classList.toggle("light");

    };


    // ====================================
    // CATEGORY FILTER
    // ====================================

    window.filterCategory = function (category) {

        const cards = document.querySelectorAll(".movie-card");

        cards.forEach(function (card) {

            const text = card.innerText.toLowerCase();

            if (text.includes(category.toLowerCase())) {

                card.style.display = "";

            } else {

                card.style.display = "none";

            }

        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };


    // ====================================
    // RESET MOVIE FILTER
    // ====================================

    window.resetMovies = function () {

        const cards = document.querySelectorAll(".movie-card");

        cards.forEach(function (card) {

            card.style.display = "";

        });

    };


    // ====================================
    // JAVASCRIPT LOADED
    // ====================================

    console.log("GOD OF MOVIES - SYSTEM READY!");

});