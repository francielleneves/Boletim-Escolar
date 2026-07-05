
const formulario   = document.getElementById("formMedia");
const campoNome    = document.getElementById("nome");
const campoMedia   = document.getElementById("media");
const mensagemErro = document.getElementById("mensagemErro");
const botaoLimpar  = document.getElementById("botaoLimpar");

const exibeNome     = document.getElementById("exibeNome");
const exibeMedia    = document.getElementById("exibeMedia");
const exibeMensagem = document.getElementById("exibeMensagem");
const carimbo       = document.getElementById("carimbo");
const carimboTexto  = document.getElementById("carimboTexto");
const anoLetivo     = document.getElementById("anoLetivo");


anoLetivo.textContent = "ano letivo " + new Date().getFullYear();

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const media = parseFloat(campoMedia.value);


  if (isNaN(media) || media < 0 || media > 10) {
    mostrarErro("Informe uma média válida, entre 0 e 10.");
    return;
  }
  mostrarErro("");


  let mensagem;
  let situacao; 

  if (media < 5.0) {
    mensagem = "Você está reprovado.";
    situacao = "reprovado";
  } else if (media < 7.0) {
    mensagem = "Você está de recuperação.";
    situacao = "recuperacao";
  } else {
    mensagem = "Parabéns! Você foi aprovado.";
    situacao = "aprovado";
  }


  exibeNome.textContent = campoNome.value.trim() || "—";
  exibeMedia.textContent = media.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  exibeMensagem.textContent = mensagem;
  exibeMensagem.className = "boletim-valor situacao-" + situacao;


  carimboTexto.textContent =
    situacao === "recuperacao" ? "recuperação" : situacao;
  carimbo.className = "carimbo carimbo-" + situacao;

  // Reinicia a animação do carimbo a cada verificação
  carimbo.hidden = true;
  void carimbo.offsetWidth; // força o navegador a "perceber" a mudança
  carimbo.hidden = false;
});


botaoLimpar.addEventListener("click", function () {
  formulario.reset();
  mostrarErro("");

  exibeNome.textContent = "—";
  exibeMedia.textContent = "—";
  exibeMensagem.textContent = "aguardando média…";
  exibeMensagem.className = "boletim-valor";
  carimbo.hidden = true;

  campoNome.focus();
});


function mostrarErro(texto) {
  mensagemErro.textContent = texto;
}