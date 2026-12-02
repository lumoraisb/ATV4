package br.pucminas.pokedex.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import br.pucminas.pokedex.model.Pokemon;

public interface PokemonRepository extends MongoRepository<Pokemon, Integer> {

    List<Pokemon> findByNameContainingIgnoreCase(String name, Sort sort);

    @Query("{ 'types': ?0 }")
    List<Pokemon> findByType(String type, Sort sort);

    Optional<Pokemon> findByNameIgnoreCase(String name);

    Optional<Pokemon> findTopByOrderByIdDesc();
}
