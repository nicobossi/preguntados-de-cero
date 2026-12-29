package com.guitarradecero.preguntados_de_cero.dto.option;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record OptionRequestDTO(
        @NotBlank(message = "La opción es obligatoria")
        @Size(max = 150, message = "La opción admite hasta 150 caracteres")
        String text,

        @NotNull(message = "Falta indicar si la opción es correcta")
        Boolean isCorrect
) {}
