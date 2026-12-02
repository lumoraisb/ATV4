package br.pucminas.pokedex.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import br.pucminas.pokedex.dto.TrainerResponse;
import br.pucminas.pokedex.exception.ApiException;
import br.pucminas.pokedex.model.Pokemon;
import br.pucminas.pokedex.model.Trainer;
import br.pucminas.pokedex.repository.PokemonRepository;
import br.pucminas.pokedex.repository.TrainerRepository;

@Service
public class TrainerService {

    private final TrainerRepository trainerRepository;
    private final PokemonRepository pokemonRepository;

    public TrainerService(TrainerRepository trainerRepository, PokemonRepository pokemonRepository) {
        this.trainerRepository = trainerRepository;
        this.pokemonRepository = pokemonRepository;
    }

    public List<TrainerResponse> findAll() {
        List<TrainerResponse> result = new ArrayList<>();
        for (Trainer trainer : trainerRepository.findAll(Sort.by("id"))) {
            result.add(toResponse(trainer));
        }
        return result;
    }

    public TrainerResponse findById(Integer id) {
        Trainer trainer = trainerRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Treinador não encontrado"));
        return toResponse(trainer);
    }

    private TrainerResponse toResponse(Trainer trainer) {
        List<Pokemon> pokemons = new ArrayList<>();
        for (Integer pokemonId : trainer.getPokemonIds()) {
            pokemonRepository.findById(pokemonId).ifPresent(pokemons::add);
        }
        return new TrainerResponse(trainer.getId(), trainer.getName(), trainer.getBadges(), pokemons);
    }
}
