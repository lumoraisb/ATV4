# Atividade 04 - Pokédex com Spring Boot e MongoDB

Continuação da Pokédex em React + Vite. Agora os dados não vêm mais de um arquivo JSON: eles ficam salvos no MongoDB e o frontend busca tudo por uma API REST feita em Spring Boot.

React + Vite -> API Spring Boot -> MongoDB

Integrantes:
- 
- 

## O que o projeto faz

- Lista os 151 Pokémon com número, nome, tipos e atributos
- Pesquisa por nome ou número (a busca é feita na API)
- Filtro por tipo (também pela API)
- Ordenação por número, nome ou atributos
- Tela de detalhes com os atributos em barras
- Cadastrar, editar e excluir Pokémon
- Aba de treinadores com as insígnias e os Pokémon de cada um

## Tecnologias

- Frontend: React + Vite
- Backend: Java 17, Spring Boot, Spring Web, Spring Data MongoDB
- Banco de dados: MongoDB Atlas
- Imagens: sprites da PokéAPI (https://github.com/PokeAPI/sprites)

## Estrutura

```
frontend/   aplicação React
backend/    API em Spring Boot (controller, service, repository, model)
Script_Pokedex.sql
README.md
```

## Como os dados foram modelados

O script SQL tem as tabelas Pokemon, Types, Rel_Pokemon_Type, Trainers e Rel_Trainer_Pokemon. No MongoDB a gente usou 3 coleções:

`pokemons`: cada Pokémon já guarda os seus tipos dentro de uma lista, então não precisou de uma coleção de relacionamento.

```json
{
  "_id": 6,
  "name": "Charizard",
  "hp": 78,
  "attack": 84,
  "defense": 78,
  "specialAttack": 109,
  "specialDefense": 85,
  "speed": 100,
  "types": ["Fire", "Flying"]
}
```

`types`: lista de tipos, usada no filtro e no cadastro.

```json
{ "_id": 2, "name": "Fire" }
```

`trainers`: cada treinador guarda os ids dos seus Pokémon.

```json
{ "_id": 1, "name": "Ash", "badges": 9, "pokemonIds": [25, 3, 6, 9, 131, 143] }
```

Obs.: no script o Mew (151) não tem nenhum tipo cadastrado, então colocamos ele como Typeless.

## Configurando o MongoDB

1. Criar um cluster gratuito no MongoDB Atlas
2. Em Database Access, criar um usuário e senha
3. Em Network Access, liberar o seu IP
4. Copiar a connection string em Connect > Drivers

Dentro da pasta `backend`, copiar o arquivo `.env.example` para `.env` e colocar a connection string:

```
MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/
MONGODB_DATABASE=pokedex
```

O `.env` está no `.gitignore` pra senha do banco não ir pro GitHub.

## Rodando o backend

Precisa ter Java 17 ou mais e Maven (ou abrir no IntelliJ).

```bash
cd backend
mvn spring-boot:run
```

A API sobe em `http://localhost:8080`.

Na primeira vez que roda, se o banco estiver vazio, a classe `DataSeeder` lê o `Script_Pokedex.sql` e salva os Pokémon, tipos e treinadores no MongoDB. Depois disso ela não roda de novo, então o que for cadastrado ou editado continua salvo.

## Rodando o frontend

Precisa ter o Node instalado (versão 20 ou mais).

```bash
cd frontend
npm install
npm run dev
```

Abrir `http://localhost:5173`. O backend precisa estar rodando.

## Endpoints

| Método | Endpoint | Descrição |
|---|---|---|
| GET | /api/pokemons | Lista todos os Pokémon |
| GET | /api/pokemons/{id} | Busca um Pokémon pelo id |
| POST | /api/pokemons | Cadastra um Pokémon |
| PUT | /api/pokemons/{id} | Atualiza um Pokémon |
| DELETE | /api/pokemons/{id} | Exclui um Pokémon |
| GET | /api/types | Lista os tipos |
| GET | /api/trainers | Lista os treinadores com seus Pokémon |

A listagem também aceita filtros: `/api/pokemons?search=char`, `/api/pokemons?search=25` e `/api/pokemons?type=Fire`.

Exemplo de JSON para cadastrar:

```json
{
  "name": "Pokemon Teste",
  "hp": 70,
  "attack": 55,
  "defense": 65,
  "specialAttack": 90,
  "specialDefense": 85,
  "speed": 60,
  "types": ["Grass"]
}
```

Se não mandar o `id`, a API usa o próximo número.

As requisições estão no arquivo `backend/requests.http` para testar pelo IntelliJ ou pela extensão REST Client do VS Code.
