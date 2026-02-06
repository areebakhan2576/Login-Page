document.getElementById("login-form").addEventListener("submit", function (event) {
    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        Swal.fire ({
            text: "please enter the email and password!",
            icon: "error",
            button: true,
            dangerMode: true
        });
     } else {
        Swal.fire ({
            title: "Login successfull",
            text: "welcome to here...🤝💗",
            icon: "success",
            button: "Alright"
        });
    }
});
