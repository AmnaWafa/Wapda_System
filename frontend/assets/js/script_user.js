fetch("./body/user_header.html")
        .then((res) => res.text())
        .then((data) => {
          document.getElementById("header").innerHTML = data;
          document.querySelectorAll("#header img").forEach((img) => {
            if (
              img.getAttribute("src") &&
              !img.getAttribute("src").startsWith("/")
            ) {
              img.src = "./body/" + img.getAttribute("src");
            }
          });
        });

      fetch("./body/sidebar_user.html")
        .then((res) => res.text())
        .then((data) => (document.getElementById("sidebar").innerHTML = data));