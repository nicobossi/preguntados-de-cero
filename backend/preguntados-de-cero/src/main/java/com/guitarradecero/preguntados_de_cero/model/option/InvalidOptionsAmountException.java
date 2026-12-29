package com.guitarradecero.preguntados_de_cero.model.option;

import com.guitarradecero.preguntados_de_cero.model.ModelException;

public class InvalidOptionsAmountException extends ModelException {
    public InvalidOptionsAmountException(String message) {
        super(message);
    }
}
