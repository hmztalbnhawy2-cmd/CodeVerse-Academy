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