package br.pucminas.pokedex.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import br.pucminas.pokedex.model.Trainer;

public interface TrainerRepository extends MongoRepository<Trainer, Integer> {

    @Query("{ 'pokemonIds': ?0 }")
    List<Trainer> findByPokemonId(Integer pokemonId);
}
