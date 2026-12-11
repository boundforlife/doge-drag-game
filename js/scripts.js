$(function () {

    console.log("Document is ready!");

    // 1. Make Doge draggable

    $("#doge-meme-pic").draggable({

        containment: "#containment-wrapper",

        scroll: false,

        drag: function (event, ui) {
            calculateWow(ui.position);
        },

        stop: function (event, ui) {
            calculateWow(ui.position);
        }

    });

    // 2. Calculate the score based on Doge's position

    function calculateWow(pos) {

        // Calculate the maximum available movement

        var maxTop =
            $("#containment-wrapper").innerHeight() -
            $("#doge-meme-pic").outerHeight();

        var maxLeft =
            $("#containment-wrapper").innerWidth() -
            $("#doge-meme-pic").outerWidth();

        // Calculate a score between 0 and 1000

        var maxDistance = Math.max(maxTop + maxLeft, 1);

        var score = Math.floor(
            ((pos.top + pos.left) / maxDistance) * 1000
        );

        score = Math.max(0, Math.min(score, 1000));

        // 3. Update the score display

        $("#score-display").text(score);

        // 4. Update the progress bar

        var percent = (score / 1000) * 100;

        $("#score-progress").css(
            "width",
            percent + "%"
        );

        $("#score-progress").attr(
            "aria-valuenow",
            percent
        );

        // 5. Update the status message

        if (score < 300) {

            $("#status-message").text(
                "Doge is warming up..."
            );

        } else if (score < 600) {

            $("#status-message").text(
                "Wow! Doge is gaining power!"
            );

        } else if (score < 900) {

            $("#status-message").text(
                "Much skill. Very drag. Wow."
            );

        } else {

            $("#status-message").text(
                "MAXIMUM WOW ACHIEVED! 💥🐶"
            );

        }

    }

});