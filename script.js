const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
}

async function submitForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  try {
    const response = await fetch("https://formspree.io/f/xaqkyrzo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json" 
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      status.innerHTML = "Thanks for your submission!";
      form.reset();
    } else {
      const errorData = await response.json();
      if (errorData.errors) {
        status.innerHTML = errorData.errors.map(err => err.message).join(", ");
      } else {
        status.innerHTML = "Oops! There was a problem submitting your form.";
      }
    }
  } catch (error) {
    status.innerHTML = "Oops! There was a network problem.";
  }
}
