package br.pucminas.pokedex.controller;

import java.net.URI;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.pucminas.pokedex.dto.PokemonRequest;
import br.pucminas.pokedex.model.Pokemon;
import br.pucminas.pokedex.service.PokemonService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/pokemons")
public class PokemonController {

    private final PokemonService pokemonService;

    public PokemonController(PokemonService pokemonService) {
        this.pokemonService = pokemonService;
    }

    @GetMapping
    public List<Pokemon> findAll(@RequestParam(required = false) String search,
                                 @RequestParam(required = false) String type) {
        return pokemonService.findAll(search, type);
    }

    @GetMapping("/{id}")
    public Pokemon findById(@PathVariable Integer id) {
        return pokemonService.findById(id);
    }

    @PostMapping
    public ResponseEntity<Pokemon> create(@Valid @RequestBody PokemonRequest request) {
        Pokemon created = pokemonService.create(request);
        return ResponseEntity.created(URI.create("/api/pokemons/" + created.getId())).body(created);
    }

    @PutMapping("/{id}")
    public Pokemon update(@PathVariable Integer id, @Valid @RequestBody PokemonRequest request) {
        return pokemonService.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        pokemonService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
