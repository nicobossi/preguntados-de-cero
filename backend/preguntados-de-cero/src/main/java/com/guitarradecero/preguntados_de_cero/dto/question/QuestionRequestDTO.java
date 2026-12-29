package com.guitarradecero.preguntados_de_cero.dto.question;

import com.guitarradecero.preguntados_de_cero.dto.option.OptionRequestDTO;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

import java.util.List;

public record QuestionRequestDTO(
        @NotBlank(message = "La pregunta es obligatoria")
        @Size(max = 250, message = "La pregunta admite hasta 250 caracteres")
        @Pattern(
                regexp = "^[a-zA-ZáéíóúÁÉÍÓÚäëïöüÄËÏÖÜñÑ0-9 .,:\\-_()&¿?¡!]+$",
                message = "La pregunta tiene caracteres no permitidos")
        String text,

        @NotNull(message = "Las opciones son obligatorias")
        List<@NotNull @Valid OptionRequestDTO> options
) {}
