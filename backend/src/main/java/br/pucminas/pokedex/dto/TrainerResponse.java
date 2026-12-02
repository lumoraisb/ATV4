package br.pucminas.pokedex.dto;

import java.util.List;

import br.pucminas.pokedex.model.Pokemon;

public record TrainerResponse(Integer id, String name, int badges, List<Pokemon> pokemons) {
}
