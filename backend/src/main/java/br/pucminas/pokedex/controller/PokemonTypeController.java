package br.pucminas.pokedex.controller;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.pucminas.pokedex.model.PokemonType;
import br.pucminas.pokedex.repository.PokemonTypeRepository;

@RestController
@RequestMapping("/api/types")
public class PokemonTypeController {

    private final PokemonTypeRepository typeRepository;

    public PokemonTypeController(PokemonTypeRepository typeRepository) {
        this.typeRepository = typeRepository;
    }

    @GetMapping
    public List<PokemonType> findAll() {
        return typeRepository.findAll(Sort.by("id"));
    }
}
