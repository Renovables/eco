// Inicializa EmailJS solo una vez con tu clave pública
emailjs.init("BBFPusPff4u-RJ_gy");

document.addEventListener("DOMContentLoaded", () => {
  const productSelect = document.getElementById("productSelect");
  const quantityInput = document.getElementById("quantity");
  const totalPrice = document.getElementById("totalPrice");
  const productImage = document.getElementById("productImage");
  const form = document.getElementById("orderForm");

  function updateTotal() {
    const precio = parseFloat(productSelect.value);
    const cantidad = parseInt(quantityInput.value) || 0;
    totalPrice.textContent = (precio * cantidad).toFixed(2);
  }

  function updateProductImage() {
    const imgSrc = productSelect.options[productSelect.selectedIndex].getAttribute("data-img");
    if (imgSrc) {
      productImage.src = imgSrc;
    }
  }

  productSelect.addEventListener("change", () => {
    updateTotal();
    updateProductImage();
  });

  quantityInput.addEventListener("input", updateTotal);

  // Inicializa valores al cargar
  updateTotal();
  updateProductImage();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const selectedOption = productSelect.options[productSelect.selectedIndex];

    // Asegúrate de tener un input email con id="email" en tu formulario
    const templateParams = {
      nombre: document.getElementById("firstName").value,
      apellido: document.getElementById("lastName").value,
      direccion: document.getElementById("address").value,
      telefono: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      producto: selectedOption.text,
      cantidad: quantityInput.value,
      total: totalPrice.textContent,
      imagen_url: selectedOption.getAttribute("data-img")
    };

    emailjs.send("service_l65u83j", "template_6pibvju", templateParams)
      .then(() => {
        alert("✅ Pedido enviado correctamente, ¡gracias!");
        form.reset();
        productSelect.selectedIndex = 0;
        updateTotal();
        updateProductImage();
      })
      .catch((error) => {
        console.error("❌ Error al enviar el pedido:", error);
        alert("Hubo un error al enviar el pedido.");
      });
  });
});



