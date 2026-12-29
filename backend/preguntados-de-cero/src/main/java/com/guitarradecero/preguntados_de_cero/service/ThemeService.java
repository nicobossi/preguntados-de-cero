package com.guitarradecero.preguntados_de_cero.service;

import com.guitarradecero.preguntados_de_cero.model.theme.Theme;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface ThemeService {
    List<Theme> getAllByDifficulty(Long difficultyId);
    Theme saveTheme(Theme theme, Long difficultyId);
    Page<Theme> searchThemes(Long difficultyId, String name, Pageable pageable);
}
