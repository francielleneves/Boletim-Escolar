# 🎓 Resultado Final do Estudante

Aplicação web de um sistema educacional que exibe mensagens personalizadas conforme a média final do estudante — apresentada em um boletim escolar estilizado, com carimbo do resultado.

> Projeto de estudo: implementação em página web de um algoritmo com **estruturas condicionais encadeadas** (se / senão-se / senão).

## 🧠 O algoritmo por trás do projeto

1. Solicite a média final do estudante.
2. Se a média for menor que 5,0: exibir "Você está reprovado."
3. Senão, se a média for menor que 7,0: exibir "Você está de recuperação."
4. Senão: exibir "Parabéns! Você foi aprovado."

Como as condições são testadas em sequência, cada ramo herda a negação dos anteriores — por isso o passo 3 não precisa verificar `media >= 5,0`. Exatamente uma das três mensagens é exibida.

## 📏 Regra de negócio

| Média final | Situação | Mensagem |
|---|---|---|
| menor que 5,0 | Reprovado | "Você está reprovado." |
| de 5,0 a 6,9 | Recuperação | "Você está de recuperação." |
| 7,0 ou mais | Aprovado | "Parabéns! Você foi aprovado." |

## ✨ Funcionalidades

- Entrada da média com validação (aceita apenas valores de 0 a 10)
- Nome do estudante opcional, exibido no boletim
- Resultado com cor por situação e carimbo animado (reprovado / recuperação / aprovado)
- Média formatada no padrão brasileiro (vírgula decimal)
- Botão para limpar e verificar outro estudante
- Layout responsivo (desktop e celular)

## 🛠️ Tecnologias

- **HTML5** — estrutura da página
- **CSS3** — tema de boletim escolar (variáveis CSS, carimbo com animação)
- **JavaScript puro (vanilla)** — condicionais encadeadas e manipulação do DOM

## 📁 Estrutura do projeto

```
media-estudante/
├── index.html   → estrutura da página
├── style.css    → estilos e tema de boletim
├── script.js    → lógica condicional e interação
└── README.md    → este arquivo
```

## 🚀 Como executar

1. Baixe ou clone este repositório:
   ```bash
   git clone https://github.com/SEU-USUARIO/media-estudante.git
   ```
2. Abra o arquivo `index.html` em qualquer navegador moderno.

## 📄 Licença

Projeto livre para fins de estudo. Sinta-se à vontade para usar, modificar e compartilhar.