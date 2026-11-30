// Configuração do Planetarium (página de apresentação e app).
// Preencha e publique; deixe vazio para desligar.
window.PLANETARIUM_CFG = {
  // Endereço do Web App do Google Apps Script ligado à planilha de inscritos (termina em /exec).
  // Passo a passo em docs/FORMULARIO.md.
  formulario: "",
  // Código do GoatCounter (o que vem antes de .goatcounter.com), para contar visitas sem cookies.
  goatcounter: ""
};
// Contador de visitas: só carrega se o código estiver preenchido.
(function () {
  var c = window.PLANETARIUM_CFG && window.PLANETARIUM_CFG.goatcounter;
  if (!c || /^(localhost|127\.)/.test(location.hostname)) return;
  var s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://" + c + ".goatcounter.com/count");
  document.head.appendChild(s);
})();
// Registra um evento (ex.: "abrir-app"); não faz nada sem o contador.
window.pcEvento = function (nome) {
  try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: nome, title: nome, event: true }); } catch (e) {}
};
