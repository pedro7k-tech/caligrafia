# Landing Page - Caderno de Prática Caligrafia (Destros & Canhotos)

Esta landing page foi desenvolvida com foco total em **alta conversão**, **design profissional infantil alinhado à identidade visual das capas** e **responsividade completa para computadores e celulares**.

---

## 📁 Estrutura de Arquivos

```
LP CALIGRAFIA/
│
├── index.html          # Estrutura HTML limpa e otimizada
├── styles.css          # Estilos modernos, responsivos e paleta oficial
├── script.js           # Funções interativas (Carrossel de fotos reais, FAQ accordion, timer, barra mobile)
├── README.md           # Instruções de uso e configuração
└── assets/
    ├── mockup-hero-3d.jpg      # Imagem 3D dos dois cadernos lado a lado (Hero)
    ├── capa-destros.jpg        # Capa original para Destros ("Mais Comprado")
    ├── capa-canhotos.jpg       # Capa original para Canhotos ("Material Inédito")
    ├── foto-frutas.jpg         # Prova real: Criança praticando palavras e frases
    ├── foto-letra-a.jpg        # Prova real: Menina praticando a letra A
    ├── foto-pai-filho.jpg      # Prova real: Pai e filho com formas geométricas
    ├── foto-quadriculado.jpg   # Prova real: Menino com malha quadriculada
    ├── foto-avo-neta.jpg       # Prova real: Avó e neta em caminhos largos
    └── foto-tracados.jpg       # Prova real: Menino com traçados iniciais
```

---

## 🚀 Como Visualizar a Página

Basta dar dois cliques no arquivo `index.html` para abrir diretamente no seu navegador (Google Chrome, Edge, Safari, etc.).

---

## ⚙️ Como Configurar os seus Links de Venda (Checkout)

Você pode configurar os links das suas plataformas de pagamento (Hotmart, Kiwify, Eduzz, Monetizze, PerfectPay, etc.) no arquivo `script.js` (linhas 10 a 14):

```javascript
const CHECKOUT_CONFIG = {
  linkDestros: "SEU_LINK_DE_CHECKOUT_DESTROS_AQUI",
  linkCanhotos: "SEU_LINK_DE_CHECKOUT_CANHOTOS_AQUI",
  linkCombo: "SEU_LINK_DE_CHECKOUT_COMBO_AQUI",
};
```

---

## 🌟 Principais Seções e Melhorias Implementadas

1. **Hero Section Ultra Focada**:
   - Headline persuasiva e direta ao ponto.
   - Mockup 3D oficial dos dois cadernos lado a lado na perspectiva perfeita.
   - Destaques objetivos: 150 atividades, traçados guiados e impressão ilimitada.
2. **Carrossel Interativo de Provas Sociais Reais**:
   - Slider dinâmico com as 6 fotos reais das crianças praticando com as folhas impressas em casa.
   - Navegação por setas, bolinhas indicadoras e arraste com o dedo (touch swipe no celular).
   - Pausa automática ao passar o mouse.
3. **3 Super Bônus de Alto Valor**:
   - *Super Bônus 1:* Guia Clínico dos Pais: Como Corrigir a Pega do Lápis e a Postura em 7 Dias (com capítulo anatômico para canhotos).
   - *Super Bônus 2:* Caderno de Desafios Motores: 45 Labirintos, Malhas Quadriculadas e Pareamento (foco e coordenação motora fina).
   - *Super Bônus 3:* Kit Gamificado: Passaporte da Escrita com Estrelas + Certificado Oficial de Mérito para emoldurar.
4. **Tabela de Ofertas Claras (R$ 27)**:
   - Oferta 1: **Caligrafia para Destros** (Selo de Mais Comprado) por R$ 27.
   - Oferta 2: **Caligrafia para Canhotos** (Selo de Material Inédito) por R$ 27.
   - Oferta Extra: **Combo Completo 2 em 1** (Destros + Canhotos) por R$ 37.
5. **Garantia Incondicional de 7 Dias**: Selo visual com risco zero.
6. **FAQ Interativo**: Accordion com respostas diretas que eliminam dúvidas de compra.
7. **Barra Flutuante para Celular (Mobile Sticky Bar)**: Botão fixo no rodapé que aparece conforme a rolagem no celular.
