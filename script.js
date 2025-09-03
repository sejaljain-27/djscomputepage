document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form"); 
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("✅ Thank you! Your message has been submitted successfully.");
    form.reset();
  });
});
 const texts = ["Innovate.", "Create.", "Compute."];
                        let textIndex = 0, charIndex = 0;
                        const typedText = document.getElementById("typed-text");

                        function type() {
                            if (charIndex < texts[textIndex].length) {
                                typedText.textContent += texts[textIndex][charIndex++];
                                setTimeout(type, 100);
                            } else {
                                setTimeout(erase, 1000);
                            }
                        }

                        function erase() {
                            if (charIndex > 0) {
                                typedText.textContent = texts[textIndex].substring(0, --charIndex);
                                setTimeout(erase, 50);
                            } else {
                                textIndex = (textIndex + 1) % texts.length;
                                setTimeout(type, 500);
                            }
                        }

                        document.addEventListener("DOMContentLoaded", type);