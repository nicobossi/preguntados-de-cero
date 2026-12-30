package com.guitarradecero.preguntados_de_cero.controller.errorHandler.model;

import com.guitarradecero.preguntados_de_cero.model.ModelException;
import com.guitarradecero.preguntados_de_cero.model.difficulty.LevelRepeatException;
import com.guitarradecero.preguntados_de_cero.model.question.QuestionTextRepeatException;
import com.guitarradecero.preguntados_de_cero.model.theme.ThemeNameRepeatException;
import com.guitarradecero.preguntados_de_cero.service.exception.NotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Date;

@RestControllerAdvice
public class ModelExceptionHandler {

    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<ErrorModelResponse> notFound(NotFoundException exception) {
        return response(HttpStatus.NOT_FOUND, exception);
    }

    @ExceptionHandler({LevelRepeatException.class,
            ThemeNameRepeatException.class,
            QuestionTextRepeatException.class})
    public ResponseEntity<ErrorModelResponse> conflict(ModelException exception) {
        return response(HttpStatus.CONFLICT, exception);
    }

    @ExceptionHandler(ModelException.class)
    public ResponseEntity<ErrorModelResponse> badRequest(ModelException exception) {
        return response(HttpStatus.BAD_REQUEST, exception);
    }

    private ResponseEntity<ErrorModelResponse> response(HttpStatus status, ModelException exception) {
        return ResponseEntity.status(status)
                .body(new ErrorModelResponse(exception.getMessage(), new Date()));
    }
}