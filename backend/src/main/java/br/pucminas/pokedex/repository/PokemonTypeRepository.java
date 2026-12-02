package br.pucminas.pokedex.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import br.pucminas.pokedex.model.PokemonType;

public interface PokemonTypeRepository extends MongoRepository<PokemonType, Integer> {

    Optional<PokemonType> findByNameIgnoreCase(String name);
}
