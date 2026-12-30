package com.guitarradecero.preguntados_de_cero.model.question;

import com.guitarradecero.preguntados_de_cero.model.option.InvalidOptionsAmountException;
import com.guitarradecero.preguntados_de_cero.model.option.MissingCorrectOptionException;
import com.guitarradecero.preguntados_de_cero.model.option.Option;
import com.guitarradecero.preguntados_de_cero.model.option.RepeatedCorrectOptionException;
import com.guitarradecero.preguntados_de_cero.model.theme.Theme;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

import static jakarta.persistence.GenerationType.AUTO;

@Entity
@Getter
@Setter(AccessLevel.PRIVATE)
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Question {

    @Id
    @GeneratedValue(strategy = AUTO)
    private Long id;

    private String text;

    @ManyToOne
    @JoinColumn(name = "theme_id")
    private Theme theme;

    @OneToMany(fetch = FetchType.EAGER, cascade = CascadeType.ALL)
    @JoinColumn(name = "id_question")
    private List<Option> options = new ArrayList<>();

    @Getter(AccessLevel.PRIVATE)
    @Transient
    private Boolean haveCorrectOption;

    public Question(String text) {
        setText(text);
        setOptions(new ArrayList<>());
        setHaveCorrectOption(false);
    }

    public void addTheme(Theme theme) {
        setTheme(theme);
    }

/*    public void verifyCandidatesOptions(List<Option> options) {
        options.forEach(this::addOption);
    }*/

    public void verifyCandidatesOptions(List<Option> options) {
        int min = 2;
        int max = 4;

        if (options.size() < min || options.size() > max) {
            throw new InvalidOptionsAmountException(invalidOptionsAmountExceptionMessage(min, max));
        }

        options.forEach(this::addOption);

        if (!getHaveCorrectOption()) {
            throw new MissingCorrectOptionException(missingCorrectOptionExceptionMessage());
        }
}

    public void addOption(Option option) {
        if(isCandidatedOption(option)) {
            throw new RepeatedCorrectOptionException(repeatedCorrectOptionMessage(option));
        }
        option.verifyQuestion(this);
    }

    public void addCorrectOption(Option option) {
        getOptions().add(option);
        setHaveCorrectOption(true);
    }

    public void addFailOption(Option failOption) {
        getOptions().add(failOption);
    }

    public List<String> optionsStatements() {
        return getOptions().stream().map(Option::getText).toList();
    }

    private Boolean isCandidatedOption(Option option) {
        return getHaveCorrectOption() && option.getIsCorrect();
    }

    String repeatedCorrectOptionMessage(Option option) {
        return "La opción " + option.getText() + " no puede ser la correcta porque la pregunta " + getText() + " ya tiene una opción correcta";
    }

    String invalidOptionsAmountExceptionMessage(int min, int max) {
        return "La pregunta debe tener entre " + min + " y " + max + " opciones";
    }

    String missingCorrectOptionExceptionMessage() {
        return "La pregunta debe tener una opción correcta";
    }
}
