package com.guitarradecero.preguntados_de_cero.dto.theme;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ThemeRequestDTO(
        @NotBlank
        @Size(max = 50)
        @Pattern(regexp = "^[A-Za-zÁÉÍÓÚáéíóúÜüÑñ0-9 .,:_()&¿?¡!-]+$")
        String name,

        @NotBlank
        @Size(max = 150)
        String description
) {
}
