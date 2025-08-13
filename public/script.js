document.addEventListener("DOMContentLoaded", () => {
  let btn1 = document.getElementById("info");
  if (btn1) {
    btn1.addEventListener("click", () => {
      let userdata = {
        lastname: document.getElementById("lastname").value,
        firstname: document.getElementById("firstname").value,
        age: document.getElementById("age").value,
        phoneno: document.getElementById("phonenumber").value,
        email: document.getElementById("email").value
      };
      localStorage.setItem("userpage1", JSON.stringify(userdata));
      fetch('/recieve', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userdata.firstname })
      })
      .then(() => {
        window.location.href = "/questions.html"; 
      });
      
    });
  }

  let btn2 = document.getElementById("submitinfo");
  if (btn2) {
    btn2.addEventListener("click", () => {
      let noofpeople = document.getElementById("noofpeople").value;
      let electricusage = document.getElementById("elecusg").value;
      let prisrc = document.querySelector('input[name="prims"]:checked')?.value || "";
      let appliances = document.querySelectorAll('input[name="appliance"]:checked');
      let allapp = Array.from(appliances).map(box => box.value);
      let acusage = document.getElementById("acRange").value;
      let optionaltext = document.getElementById("comments").value;

      const page2data = {
        totalpeople: noofpeople,
        elusage: electricusage,
        primssrc: prisrc,
        allappliances: allapp,
        actime: acusage,
        opttext: optionaltext,
      };

      const page1data=JSON.parse(localStorage.getItem("userpage1"));
      if (!page1data) {
        alert("something went wrong start filling again");
        window.location.href="/index.html";
      }

      const finaldata={
        ...page1data,
        ...page2data
      };
      fetch('/submit',{
        method:"POST",
        headers: { "Content-Type": "application/json" },
        body:JSON.stringify(finaldata)
      })
      .then((response) => response.text())
        .then((msg) => {
          console.log("Server response:", msg);
          alert("DATA IS SAVED");
          localStorage.removeItem("userpage1");
          window.location.href = "thankyou";
        })
        .catch((err) => {
          console.error("Fetch Error:", err);
          alert("Something went wrong while saving your data.");
        });

    });
  }
  else {
    console.warn("Submit button (userbutton) not found. If you're on the first page, this is expected.");
  }
});
