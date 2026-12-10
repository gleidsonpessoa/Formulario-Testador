    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzTSskyG4DuG4_jCl2dGNr5QXj3iboyRDzjzOENm-AHYQ8m8HpQD1nXqsUD9SNEr9rR/exec";

    const form = document.getElementById("testerForm");
    const submitBtn = document.getElementById("submitBtn");
    const statusMessage = document.getElementById("statusMessage");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const emailInput = document.getElementById("email").value.trim().toLowerCase();
      const nomeInput = document.getElementById("nome").value.trim();

      submitBtn.disabled = true;
      submitBtn.textContent = "Enviando inscrição...";
      statusMessage.className = "status-box";
      statusMessage.style.display = "none";

      const payload = new URLSearchParams();
      payload.append("email", emailInput);
      payload.append("nome", nomeInput || "Não informado");
      payload.append("compromisso", "Sim");

      try {
        const response = await fetch(SCRIPT_URL, {
          method: "POST",
          body: payload
        });

        if (!response.ok) {
          throw new Error("Falha na comunicação com o servidor.");
        }

        const result = await response.json();

        if (result.status === "success") {
          form.reset();
          form.style.display = "none";
          showStatus(
            "success",
            "<strong>Obrigado pela inscrição!</strong> Em breve enviarei o link da Play Store no seu e-mail ou WhatsApp para darmos início aos 14 dias de teste. Conto com você!"
          );
        } else {
          throw new Error(result.message || "Erro ao registrar dados.");
        }
      } catch (error) {
        showStatus(
          "error",
          "Não foi possível concluir o envio agora. Verifique sua conexão e tente novamente."
        );
        submitBtn.disabled = false;
        submitBtn.textContent = "Quero Participar dos Testes";
      }
    });

    function showStatus(type, htmlContent) {
      statusMessage.className = `status-box ${type}`;
      statusMessage.innerHTML = htmlContent;
      statusMessage.style.display = "block";
    }