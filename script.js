document.addEventListener('DOMContentLoaded', () => {

    // Form logic
    const form = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success');
    const submitBtn = document.getElementById('submit-btn');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Loading state
            submitBtn.classList.add('loading');

            const formData = new FormData(form);

            fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
                .then(response => {
                    submitBtn.classList.remove('loading');
                    if (response.ok) {
                        form.style.display = 'none';
                        successMsg.style.opacity = '1';
                        successMsg.style.height = 'auto';
                        successMsg.style.marginTop = '20px';
                        successMsg.style.pointerEvents = 'auto';
                        form.reset();
                    } else {
                        response.json().then(data => {
                            if (Object.hasOwn(data, 'errors')) {
                                alert(data["errors"].map(error => error["message"]).join(", "));
                            } else {
                                alert("Hubo un problema al enviar su formulario. ¿Configuró su ID de Formspree?");
                            }
                        });
                    }
                })
                .catch(error => {
                    submitBtn.classList.remove('loading');
                    alert("Error de red. Inténtelo nuevamente.");
                });
        });
    }

});
