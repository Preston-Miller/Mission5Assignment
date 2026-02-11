$(document).ready(function () {
    $("#btnCalculate").click(function () {
        // 1. Get the values from the input fields
        // parseFloat ensures we are working with numbers, not strings
        let hours = parseFloat($("#hours").val());
        let rate = parseFloat($("#rate").val());

        // 2. Validation: Check if the input is a positive number
        if (isNaN(hours) || hours <= 0) {
            alert("Please enter a valid positive number of hours.");
            $("#total").val(""); // Clear previous total if invalid
            return;
        }

        // 3. Perform the calculation
        let total = hours * rate;

        // 4. Output the result formatted as currency
        $("#total").val(total.toFixed(2));
    });
});