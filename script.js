let questions = document.querySelectorAll(".faq-question");

questions.forEach(function(question) {

    question.addEventListener("click", function() {

        let answer = question.nextElementSibling;

        if (answer.style.display === "block") {
            answer.style.display = "none";
            question.querySelector("span").innerText = "+";
        } else {
            answer.style.display = "block";
            question.querySelector("span").innerText = "−";
        }

    });

});