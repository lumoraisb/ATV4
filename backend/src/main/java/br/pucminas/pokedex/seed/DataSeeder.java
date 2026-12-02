package br.pucminas.pokedex.seed;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import br.pucminas.pokedex.model.Pokemon;
import br.pucminas.pokedex.model.PokemonType;
import br.pucminas.pokedex.model.Trainer;
import br.pucminas.pokedex.repository.PokemonRepository;
import br.pucminas.pokedex.repository.PokemonTypeRepository;
import br.pucminas.pokedex.repository.TrainerRepository;

@Component
public class DataSeeder implements CommandLineRunner {

    private final PokemonRepository pokemonRepository;
    private final PokemonTypeRepository typeRepository;
    private final TrainerRepository trainerRepository;

    public DataSeeder(PokemonRepository pokemonRepository,
                      PokemonTypeRepository typeRepository,
                      TrainerRepository trainerRepository) {
        this.pokemonRepository = pokemonRepository;
        this.typeRepository = typeRepository;
        this.trainerRepository = trainerRepository;
    }

    @Override
    public void run(String... args) throws IOException {
        if (pokemonRepository.count() > 0) {
            return;
        }

        String sql = new ClassPathResource("data/Script_Pokedex.sql")
                .getContentAsString(StandardCharsets.UTF_8);
        Map<String, List<Map<String, String>>> tables = SqlScriptParser.parse(sql);

        Map<Integer, String> typeNames = new HashMap<>();
        List<PokemonType> types = new ArrayList<>();
        for (Map<String, String> row : tables.get("Types")) {
            int id = Integer.parseInt(row.get("ID_Type"));
            typeNames.put(id, row.get("Type"));
            types.add(new PokemonType(id, row.get("Type")));
        }

        Map<Integer, List<String>> pokemonTypes = new HashMap<>();
        for (Map<String, String> row : tables.get("Rel_Pokemon_Type")) {
            int pokemonId = Integer.parseInt(row.get("ID_Pokemon"));
            String typeName = typeNames.get(Integer.parseInt(row.get("ID_Type")));
            pokemonTypes.computeIfAbsent(pokemonId, k -> new ArrayList<>()).add(typeName);
        }

        List<Pokemon> pokemons = new ArrayList<>();
        for (Map<String, String> row : tables.get("Pokemon")) {
            int id = Integer.parseInt(row.get("ID_Pokemon"));
            List<String> typesOfPokemon = pokemonTypes.getOrDefault(id, new ArrayList<>(List.of("Typeless")));

            pokemons.add(new Pokemon(
                    id,
                    row.get("Pokemon"),
                    Integer.parseInt(row.get("HP")),
                    Integer.parseInt(row.get("Attack")),
                    Integer.parseInt(row.get("Defense")),
                    Integer.parseInt(row.get("Special_Attack")),
                    Integer.parseInt(row.get("Special_Defense")),
                    Integer.parseInt(row.get("Speed")),
                    typesOfPokemon));
        }

        Map<Integer, List<Integer>> trainerPokemons = new HashMap<>();
        for (Map<String, String> row : tables.get("Rel_Trainer_Pokemon")) {
            int trainerId = Integer.parseInt(row.get("ID_Trainer"));
            int pokemonId = Integer.parseInt(row.get("ID_Pokemon"));
            trainerPokemons.computeIfAbsent(trainerId, k -> new ArrayList<>()).add(pokemonId);
        }

        List<Trainer> trainers = new ArrayList<>();
        for (Map<String, String> row : tables.get("Trainers")) {
            int id = Integer.parseInt(row.get("ID_Trainer"));
            trainers.add(new Trainer(
                    id,
                    row.get("Trainer"),
                    Integer.parseInt(row.get("Badges")),
                    trainerPokemons.getOrDefault(id, new ArrayList<>())));
        }

        typeRepository.deleteAll();
        trainerRepository.deleteAll();
        typeRepository.saveAll(types);
        pokemonRepository.saveAll(pokemons);
        trainerRepository.saveAll(trainers);

        System.out.println("Banco populado com " + pokemons.size() + " pokemons, "
                + types.size() + " tipos e " + trainers.size() + " treinadores");
    }
}
