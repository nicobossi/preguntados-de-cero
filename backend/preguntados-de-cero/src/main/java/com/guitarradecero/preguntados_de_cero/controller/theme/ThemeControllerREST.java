package com.guitarradecero.preguntados_de_cero.controller.theme;

import com.guitarradecero.preguntados_de_cero.adapter.theme.ThemeMapper;
import com.guitarradecero.preguntados_de_cero.dto.theme.ThemeRequestDTO;
import com.guitarradecero.preguntados_de_cero.dto.theme.ThemeResponseDTO;
import com.guitarradecero.preguntados_de_cero.model.theme.Theme;
import com.guitarradecero.preguntados_de_cero.service.ThemeService;
import jakarta.validation.Valid;
import lombok.Getter;
import lombok.Setter;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Getter
@Setter
@RestController
@RequestMapping("/api/theme")
public class ThemeControllerREST {

    private final ThemeService themeService;

    public ThemeControllerREST(ThemeService themeService){
        this.themeService = themeService;
    }

    @PostMapping("/add/{difficultyId}")
    public ResponseEntity<ThemeResponseDTO> addTheme(@Valid @RequestBody ThemeRequestDTO themeDTO, @PathVariable Long difficultyId) {

        Theme theme = getThemeService().saveTheme(ThemeMapper.INSTANCE.dtoToModel(themeDTO), difficultyId);

        return ResponseEntity.ok(ThemeMapper.INSTANCE.modelToDto(theme));
    }

    @GetMapping("/{difficultyId}")
    public ResponseEntity<List<ThemeResponseDTO>> getAllThemesByDifficulty(@PathVariable Long difficultyId){

        List<ThemeResponseDTO> themes = getThemeService().getAllByDifficulty(difficultyId).stream()
                .map(ThemeMapper.INSTANCE::modelToDto)
                .toList();

        return ResponseEntity.ok(themes);
    }

    @GetMapping("/search")
    public ResponseEntity<Page<ThemeResponseDTO>> searchThemes(@RequestParam Long difficultyId,
                                                               @RequestParam(defaultValue = "") String name,
                                                               @PageableDefault(size = 10) Pageable pageable) {

        Page<ThemeResponseDTO> themes = getThemeService()
                .searchThemes(difficultyId, name, pageable)
                .map(ThemeMapper.INSTANCE::modelToDto);

        return ResponseEntity.ok(themes);
    }
}
