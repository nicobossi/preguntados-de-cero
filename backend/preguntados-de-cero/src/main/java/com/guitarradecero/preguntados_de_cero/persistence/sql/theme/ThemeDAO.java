package com.guitarradecero.preguntados_de_cero.persistence.sql.theme;

import com.guitarradecero.preguntados_de_cero.model.theme.Theme;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ThemeDAO extends JpaRepository<Theme,Long> {
    List<Theme> findAllByDifficultyId(Long difficultyId);
    boolean existsByNameIgnoreCaseAndDifficulty_Id(String name, Long difficultyId);
    Page<Theme> findThemesByDifficulty_IdAndNameContainingIgnoreCaseOrderByNameAsc(Long difficultyId, String name, Pageable pageable);
}
