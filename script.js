function logout() {
    localStorage.removeItem("studentName");
    window.location.href = "login.html";
}
function checkLogin() {
    const studentName = localStorage.getItem("studentName");

    if (!studentName) {
        window.location.href = "login.html";
        return null;
    }

    return studentName;
}

// فتح نافذة خطة التعلم
function openLearningPlan() {
    document.getElementById("learning-plan").classList.add("active");
    document.body.style.overflow = "hidden";
}

// إغلاق نافذة خطة التعلم
function closeLearningPlan() {
    document.getElementById("learning-plan").classList.remove("active");
    document.body.style.overflow = "";
}

// الإغلاق عند الضغط خارج النافذة
document.getElementById("learning-plan")?.addEventListener("click", function(event) {
    if (event.target === this) {
        closeLearningPlan();
    }
});

// الإغلاق بزر Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeLearningPlan();
    }
});
