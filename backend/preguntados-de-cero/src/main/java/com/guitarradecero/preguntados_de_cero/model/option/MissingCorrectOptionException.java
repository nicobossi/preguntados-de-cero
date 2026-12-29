package com.guitarradecero.preguntados_de_cero.model.option;

import com.guitarradecero.preguntados_de_cero.model.ModelException;

public class MissingCorrectOptionException extends ModelException {
    public MissingCorrectOptionException(String message) {
        super(message);
    }
}
