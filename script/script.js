const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
        return;
    }

    sendMail();
});

function sendMail(){
    // Keep this guard so SendMail cannot send if called from elsewhere too.
    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    var params = {
        name: document.getElementById("visitorName").value,
        email: document.getElementById("visitorEmail").value,
        subject: document.getElementById("visitorSubject").value,
        message: document.getElementById("visitorMessage").value,
    };

    const serviceID = "service_zhbgoi2";
    const templateID = "template_c0b8rth";

emailjs.send(serviceID , templateID, params)
   .then(res=>{
       document.getElementById("visitorName").value = "";
       document.getElementById("visitorEmail").value = "";
       document.getElementById("visitorSubject").value = "";
       document.getElementById("visitorMessage").value = "";
       console.log(res);
       alert("Your message sent successfully!!");
   })
   .catch(err=>console.log(err));
}
