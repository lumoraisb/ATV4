package br.pucminas.pokedex.dto;

import java.util.List;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;

public record PokemonRequest(
        Integer id,

        @NotBlank(message = "O nome é obrigatório")
        String name,

        @Min(value = 1, message = "HP deve ser entre 1 e 255")
        @Max(value = 255, message = "HP deve ser entre 1 e 255")
        int hp,

        @Min(value = 1, message = "Attack deve ser entre 1 e 255")
        @Max(value = 255, message = "Attack deve ser entre 1 e 255")
        int attack,

        @Min(value = 1, message = "Defense deve ser entre 1 e 255")
        @Max(value = 255, message = "Defense deve ser entre 1 e 255")
        int defense,

        @Min(value = 1, message = "Special Attack deve ser entre 1 e 255")
        @Max(value = 255, message = "Special Attack deve ser entre 1 e 255")
        int specialAttack,

        @Min(value = 1, message = "Special Defense deve ser entre 1 e 255")
        @Max(value = 255, message = "Special Defense deve ser entre 1 e 255")
        int specialDefense,

        @Min(value = 1, message = "Speed deve ser entre 1 e 255")
        @Max(value = 255, message = "Speed deve ser entre 1 e 255")
        int speed,

        @NotEmpty(message = "Escolha pelo menos um tipo")
        @Size(max = 2, message = "O Pokémon pode ter no máximo 2 tipos")
        List<String> types
) {
}
