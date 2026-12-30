
// Select Monthly and Yearly buttons
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

// Select all pricing elements
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

// Function to change billing period
function setPeriod(period) {

    // Update all prices
    prices.forEach(function(price) {

        const amount = Number(price.dataset[period]);

        price.textContent = "₹" + amount.toLocaleString("en-IN");

    });

    // Update price labels
    units.forEach(function(unit) {

        unit.textContent =
            period === "monthly" ? "per month" : "per year";

    });

    // Update active button and accessibility status
    monthlyButton.classList.toggle(
        "active",
        period === "monthly"
    );

    yearlyButton.classList.toggle(
        "active",
        period === "yearly"
    );

    monthlyButton.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );

}

// Monthly button click
monthlyButton.addEventListener("click", function() {
    setPeriod("monthly");
});

// Yearly button click
yearlyButton.addEventListener("click", function() {
    setPeriod("yearly");
});

// Show monthly prices when the website opens
setPeriod("monthly");
