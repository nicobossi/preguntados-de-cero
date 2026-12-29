package com.guitarradecero.preguntados_de_cero.service.impl;

import com.guitarradecero.preguntados_de_cero.model.difficulty.Difficulty;
import com.guitarradecero.preguntados_de_cero.model.theme.Theme;
import com.guitarradecero.preguntados_de_cero.model.theme.ThemeNameRepeatException;
import com.guitarradecero.preguntados_de_cero.persistence.sql.difficulty.DifficultyDAO;
import com.guitarradecero.preguntados_de_cero.persistence.sql.theme.ThemeDAO;
import com.guitarradecero.preguntados_de_cero.service.ThemeService;
import com.guitarradecero.preguntados_de_cero.service.exception.NotFoundException;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.Setter;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Setter(AccessLevel.PRIVATE)
@Getter(AccessLevel.PRIVATE)
@Service
@Transactional
public class ThemeServiceImpl implements ThemeService {

    private ThemeDAO themeDao;
    private DifficultyDAO difficultyDao;

    public ThemeServiceImpl(ThemeDAO themeDAO, DifficultyDAO difficultyDAO) {
        setThemeDao(themeDAO);
        setDifficultyDao(difficultyDAO);
    }

    @Override
    public List<Theme> getAllByDifficulty(Long difficultyId) {
        return getThemeDao().findAllByDifficultyId(difficultyId);
    }

    @Override
    public Theme saveTheme(Theme theme, Long difficultyId) {
        Difficulty difficulty = difficultyWithId(difficultyId);

        if (repeatedThemeInDifficulty(theme, difficultyId)){
            throw new ThemeNameRepeatException(themeNameRepeatMessage(theme));
        }

        difficulty.addTheme(theme);

        try {
            return getThemeDao().saveAndFlush(theme);
        }
        catch (DataIntegrityViolationException e) {
            throw new ThemeNameRepeatException(themeNameRepeatMessage(theme));
        }
    }

    @Override
    public Page<Theme> searchThemes(Long difficultyId, String name, Pageable pageable) {
        return getThemeDao().findThemesByDifficulty_IdAndNameContainingIgnoreCaseOrderByNameAsc(difficultyId, name, pageable);
    }

    private boolean repeatedThemeInDifficulty(Theme theme, Long difficultyId) {
        return getThemeDao().existsByNameIgnoreCaseAndDifficulty_Id(theme.getName(), difficultyId);
    }

    private Difficulty difficultyWithId(Long difficultyId) {
        return getDifficultyDao().findById(difficultyId)
                .orElseThrow(() -> new NotFoundException(
                        difficultyNotFoundMessage(difficultyId)));
    }

    String themeNameRepeatMessage(Theme theme) {
        return "name: " + theme.getName() + " is repeat";
    }

    String difficultyNotFoundMessage(Long difficultyId) {
        return "Difficulty not found with id: " + difficultyId;
    }

    void clearAll(){
        getThemeDao().deleteAll();
    }
}
