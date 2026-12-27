package com.guitarradecero.preguntados_de_cero.service.impl;

import com.guitarradecero.preguntados_de_cero.dto.question.QuestionWithOptions;
import com.guitarradecero.preguntados_de_cero.model.option.Option;
import com.guitarradecero.preguntados_de_cero.model.question.Question;
import com.guitarradecero.preguntados_de_cero.model.question.QuestionTextRepeatException;
import com.guitarradecero.preguntados_de_cero.model.theme.Theme;
import com.guitarradecero.preguntados_de_cero.persistence.sql.question.QuestionDAO;
import com.guitarradecero.preguntados_de_cero.persistence.sql.theme.ThemeDAO;
import com.guitarradecero.preguntados_de_cero.service.QuestionService;
import com.guitarradecero.preguntados_de_cero.service.exception.NotFoundException;
import lombok.AccessLevel;
import lombok.Getter;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Getter(AccessLevel.PRIVATE)
@Service
@Transactional
public class QuestionServiceImpl implements QuestionService {

    private QuestionDAO questionDao;
    private ThemeDAO themeDao;

    QuestionServiceImpl(QuestionDAO dao, ThemeDAO themeDao) {
        this.questionDao = dao;
        this.themeDao = themeDao;
    }

    @Override
    public List<QuestionWithOptions> findQuestionsByTheme(Long themeId) {
        return getQuestionDao().findByThemeId(themeId);
    }

    @Override
    public Question saveQuestion(Question question, Long themeId, List<Option> options) {
        Theme persistedTheme = themeWithId(themeId);

        if (repeatedQuestionInTheme(question, themeId)) {
            throw new QuestionTextRepeatException(repeatedQuestionMessage(question, persistedTheme));
        }

        question.addTheme(persistedTheme);
        question.verifyCandidatesOptions(options);

        try {
            return getQuestionDao().saveAndFlush(question);
        } catch (DataIntegrityViolationException e) {
            throw new QuestionTextRepeatException(repeatedQuestionMessage(question, persistedTheme));
        }

    }

    private boolean repeatedQuestionInTheme(Question question, Long themeId) {
        return getQuestionDao().existsByTextIgnoreCaseAndTheme_Id(question.getText(), themeId);
    }

    String repeatedQuestionMessage(Question question, Theme theme) {
        return "Question: '" + question.getText() + "' already exists in Theme: '" + theme.getName() + "'" + " with Difficulty: " + theme.getDifficulty().getLevel();
    }

    private Theme themeWithId(Long themeId) {
        return getThemeDao().
                findById(themeId).
                orElseThrow(() -> new NotFoundException("Theme not found with id: " + themeId));
    }

    void clearAll() {
        getThemeDao().deleteAll();
        getQuestionDao().deleteAll();
    }
}
