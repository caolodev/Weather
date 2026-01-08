Weather App React

Uma aplicação React para consultar a previsão do tempo usando a API Open Meteo.
O app mostra informações de clima atuais e previsão para os próximos dias de forma responsiva.

## Funcionalidades

Consultar previsão do tempo por cidade ou coordenadas.

Exibição de temperatura, vento, umidade e condições climáticas.

Layout responsivo para desktop, tablet e celular.

Consumo de API REST do Open Meteo.

🛠 Tecnologias

React (v18+)

TailwindCSS (opcional, para layout responsivo)

Fetch API / Axios para requisições HTTP

Open Meteo API (https://open-meteo.com
)

## Instalação

Clone o repositório:

git clone https://github.com/seu-usuario/weather-app.git
cd weather-app

Instale as dependências:

npm install

Inicie o servidor de desenvolvimento:

npm start

O app estará disponível em: http://localhost:3000

## Uso

Digite o nome da cidade ou use geolocalização.

A aplicação buscará os dados da API do Open Meteo.

Visualize a previsão do tempo atual e dos próximos dias.

## Responsividade

O layout foi construído para se adaptar a diferentes telas usando Flexbox/Grid e TailwindCSS.

Mobile: cards empilhados

Tablet: 2–3 cards por linha

Desktop: múltiplos cards lado a lado

⚡ Exemplo de API Request
const response = await fetch(
'https://api.open-meteo.com/v1/forecast?latitude=51.51&longitude=-0.13&hourly=temperature_2m'
);
const data = await response.json();
console.log(data);

## Possíveis melhorias

Adicionar busca por cidade via autocomplete

Gráfico de temperatura usando Chart.js ou Recharts

Tema claro/escuro

LocalStorage para salvar cidades favoritas

Autor

Edson Caolo
email: caolo.dev@gmail.com
link: https://caolodev.github.io/Weather/
