// Objeto que armazena todo o conteúdo do guia
const guiaRenda = [
    {
        titulo: "1. Venda de Produtos e Conteúdo",
        descricao: "Essa é uma das formas mais diretas de lucrar na internet, seja com algo que você já tem ou com seu conhecimento.",
        tipo: "tabela",
        headers: ["Ideia", "O que fazer", "Onde começar"],
        dados: [
            ["Marketing de Afiliados", "Promover produtos (físicos ou digitais) de outras pessoas/empresas usando seu link exclusivo. Você ganha uma comissão por cada venda realizada através dele.", "Plataformas como Hotmart, Monetizze, Eduzz ou programas de afiliados de grandes varejistas (Magazine Luiza, Amazon)."],
            ["Criação e Venda de Produtos Digitais (Infoprodutos)", "Criar e vender materiais como e-books, cursos online, planilhas, templates ou videoaulas sobre um assunto que você domina.", "Plataformas como Hotmart, Kiwify ou Udemy."],
            ["Venda de Produtos Físicos", "Criar uma loja virtual (e-commerce) para vender seus próprios produtos, revender mercadorias (revendedora online) ou vender itens usados que você não precisa mais.", "Crie sua própria loja (via Nuvemshop, Shopify) ou use marketplaces como Mercado Livre, Enjoei ou OLX."]
        ]
    },
    {
        titulo: "2. Prestando Serviços (Freelancer)",
        descricao: "Se você tem alguma habilidade específica, pode transformá-la em serviços online para clientes no Brasil e no mundo.",
        tipo: "tabela",
        headers: ["Habilidade", "Serviço Oferecido", "Plataformas de Freelance"],
        dados: [
            ["Comunicação/Escrita", "Redator(a) e Revisor(a) de textos para blogs, sites e redes sociais. Tradutor(a) de conteúdo para outros idiomas.", "Workana, 99Freelas, Upwork, Freelancer."],
            ["Design/Vídeo", "Designer Gráfico (criação de logotipos, posts, identidade visual) ou Editor(a) de Vídeo para YouTube e redes sociais (TikTok, Instagram Reels).", "Workana, Fiverr, GetNinjas."],
            ["Gestão/Administração", "Assistente Virtual (organização de e-mails, agendas, tarefas administrativas) ou Social Media (gestão de redes sociais para empresas e influenciadores).", "LinkedIn ou plataformas de freelance."],
            ["Programação/TI", "Desenvolvedor(a) de sites, aplicativos e softwares.", "Upwork, Freelancer."]
        ]
    },
    {
        titulo: "3. Criação de Conteúdo e Engajamento",
        descricao: "Para quem gosta de aparecer ou de produzir conteúdo para um público específico.",
        tipo: "lista",
        dados: [
            "<strong>Crie um Canal no YouTube ou Conteúdo em Redes Sociais:</strong> Ganhe dinheiro com publicidade (monetização), parcerias (publipost) ou doações dos seguidores. O mesmo vale para TikTok e Instagram.",
            "<strong>Streaming de Jogos:</strong> Transmita suas partidas de jogos ao vivo em plataformas como Twitch ou YouTube Gaming e ganhe com doações e assinaturas.",
            "<strong>Crie um Blog:</strong> Publique artigos sobre um nicho que você entende (finanças, culinária, viagens) e monetize com anúncios (Google AdSense) ou links de afiliados."
        ]
    },
    {
        titulo: "4. Renda Extra Rápida (Para Iniciantes)",
        descricao: "Estas são opções que exigem pouco ou nenhum investimento inicial e podem gerar uma renda mais rápida:",
        tipo: "lista",
        dados: [
            "<strong>Responda Pesquisas Online:</strong> Algumas empresas pagam para você dar sua opinião sobre produtos e serviços. (Ex: YouGov, VocêOpina.)",
            "<strong>Teste Aplicativos e Sites:</strong> Seja pago para testar a usabilidade e encontrar erros em sites e apps antes de serem lançados.",
            "<strong>Revenda/Brechó Online:</strong> Venda roupas, sapatos, livros e eletrônicos que você não usa mais em plataformas de segunda mão. (Ex: Enjoei, OLX, Facebook Marketplace.)"
        ]
    }
];

// Função principal para construir o HTML a partir dos dados JS
function construirConteudo() {
    const container = document.getElementById('conteudo-dinamico');
    let htmlContent = ''; // String onde vamos acumular o HTML

    guiaRenda.forEach(secao => {
        // Inicia a seção com o título e a descrição
        htmlContent += `<h2>${secao.titulo}</h2>`;
        htmlContent += `<p>${secao.descricao}</p>`;

        // Verifica o tipo de elemento (Tabela ou Lista) e constrói
        if (secao.tipo === "tabela") {
            htmlContent += '<table><thead><tr>';
            
            // Cria os cabeçalhos da tabela (th)
            secao.headers.forEach(header => {
                htmlContent += `<th>${header}</th>`;
            });
            htmlContent += '</tr></thead><tbody>';

            // Cria as linhas e células da tabela (tr e td)
            secao.dados.forEach(linha => {
                htmlContent += '<tr>';
                linha.forEach(celula => {
                    htmlContent += `<td>${celula}</td>`;
                });
                htmlContent += '</tr>';
            });
            htmlContent += '</tbody></table>';

        } else if (secao.tipo === "lista") {
            htmlContent += '<ul>';
            
            // Cria os itens da lista (li)
            secao.dados.forEach(item => {
                htmlContent += `<li>${item}</li>`;
            });
            htmlContent += '</ul>';
        }
    });

    // Insere todo o HTML gerado na página
    container.innerHTML = htmlContent;
}

// Chama a função quando a página for totalmente carregada
document.addEventListener('DOMContentLoaded', construirConteudo);