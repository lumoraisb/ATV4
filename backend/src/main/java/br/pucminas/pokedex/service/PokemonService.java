package br.pucminas.pokedex.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import br.pucminas.pokedex.dto.PokemonRequest;
import br.pucminas.pokedex.exception.ApiException;
import br.pucminas.pokedex.model.Pokemon;
import br.pucminas.pokedex.model.PokemonType;
import br.pucminas.pokedex.model.Trainer;
import br.pucminas.pokedex.repository.PokemonRepository;
import br.pucminas.pokedex.repository.PokemonTypeRepository;
import br.pucminas.pokedex.repository.TrainerRepository;

@Service
public class PokemonService {

    private final PokemonRepository pokemonRepository;
    private final PokemonTypeRepository typeRepository;
    private final TrainerRepository trainerRepository;

    public PokemonService(PokemonRepository pokemonRepository,
                          PokemonTypeRepository typeRepository,
                          TrainerRepository trainerRepository) {
        this.pokemonRepository = pokemonRepository;
        this.typeRepository = typeRepository;
        this.trainerRepository = trainerRepository;
    }

    public List<Pokemon> findAll(String search, String type) {
        Sort sort = Sort.by("id");
        List<Pokemon> pokemons;

        if (search != null && search.trim().matches("\\d+")) {
            pokemons = new ArrayList<>();
            pokemonRepository.findById(Integer.parseInt(search.trim())).ifPresent(pokemons::add);
        } else if (search != null && !search.isBlank()) {
            pokemons = pokemonRepository.findByNameContainingIgnoreCase(search.trim(), sort);
        } else if (type != null && !type.isBlank()) {
            return pokemonRepository.findByType(type, sort);
        } else {
            return pokemonRepository.findAll(sort);
        }

        if (type != null && !type.isBlank()) {
            return pokemons.stream().filter(p -> p.getTypes().contains(type)).toList();
        }
        return pokemons;
    }

    public Pokemon findById(Integer id) {
        return pokemonRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Pokémon não encontrado"));
    }

    public Pokemon create(PokemonRequest request) {
        Integer id = request.id();
        if (id == null) {
            id = pokemonRepository.findTopByOrderByIdDesc().map(p -> p.getId() + 1).orElse(1);
        }

        if (pokemonRepository.existsById(id)) {
            throw new ApiException(HttpStatus.CONFLICT, "Já existe um Pokémon com o número " + id);
        }
        checkName(request.name(), null);

        Pokemon pokemon = new Pokemon();
        pokemon.setId(id);
        fillPokemon(pokemon, request);
        return pokemonRepository.save(pokemon);
    }

    public Pokemon update(Integer id, PokemonRequest request) {
        Pokemon pokemon = findById(id);
        checkName(request.name(), id);
        fillPokemon(pokemon, request);
        return pokemonRepository.save(pokemon);
    }

    public void delete(Integer id) {
        Pokemon pokemon = findById(id);

        List<Trainer> trainers = trainerRepository.findByPokemonId(id);
        for (Trainer trainer : trainers) {
            trainer.getPokemonIds().removeIf(pokemonId -> pokemonId.equals(id));
            trainerRepository.save(trainer);
        }

        pokemonRepository.delete(pokemon);
    }

    private void fillPokemon(Pokemon pokemon, PokemonRequest request) {
        pokemon.setName(request.name().trim());
        pokemon.setHp(request.hp());
        pokemon.setAttack(request.attack());
        pokemon.setDefense(request.defense());
        pokemon.setSpecialAttack(request.specialAttack());
        pokemon.setSpecialDefense(request.specialDefense());
        pokemon.setSpeed(request.speed());

        List<String> types = new ArrayList<>();
        for (String typeName : request.types()) {
            PokemonType type = typeRepository.findByNameIgnoreCase(typeName.trim())
                    .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "Tipo inválido: " + typeName));
            if (!types.contains(type.getName())) {
                types.add(type.getName());
            }
        }
        pokemon.setTypes(types);
    }

    private void checkName(String name, Integer currentId) {
        pokemonRepository.findByNameIgnoreCase(name.trim()).ifPresent(existing -> {
            if (!existing.getId().equals(currentId)) {
                throw new ApiException(HttpStatus.CONFLICT, "Já existe um Pokémon com esse nome");
            }
        });
    }
}
