package com.guitarradecero.preguntados_de_cero.configuration.seeders;

import com.guitarradecero.preguntados_de_cero.model.difficulty.Difficulty;
import com.guitarradecero.preguntados_de_cero.model.option.CorrectOption;
import com.guitarradecero.preguntados_de_cero.model.option.FailOption;
import com.guitarradecero.preguntados_de_cero.model.option.Option;
import com.guitarradecero.preguntados_de_cero.model.question.Question;
import com.guitarradecero.preguntados_de_cero.model.theme.Theme;
import com.guitarradecero.preguntados_de_cero.service.DifficultyService;
import com.guitarradecero.preguntados_de_cero.service.QuestionService;
import com.guitarradecero.preguntados_de_cero.service.ThemeService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

import java.util.*;

@Component
@Profile("dev")
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final DifficultyService difficultyService;
    private final ThemeService themeService;
    private final QuestionService questionService;
    private Random random = new Random();

    @Override
    public void run(String... args) throws Exception {

        // Difficulties ids
        List<Long> difficultiesIds = List.of(
                difficultyService.save(new Difficulty(1)).getId(),
                difficultyService.save(new Difficulty(2)).getId(),
                difficultyService.save(new Difficulty(3)).getId()
        );

        // Themes ids
        List<String> themeNamesDifficulty1 = List.of("Tema A1", "Tema B1", "Tema C1", "Tema D1", "Tema E1", "Tema F1");
        List<String> themeNamesDifficulty2 = List.of("Tema A2", "Tema B2", "Tema C2", "Tema D2", "Tema E2", "Tema F2");
        List<String> themeNamesDifficulty3 = List.of("Tema A3", "Tema B3", "Tema C3", "Tema D3", "Tema E3", "Tema F3");
        List<Long> themesIds = new ArrayList<>();
        themesIds.addAll(persistThemesInDifficultyAndGetThemesIds(themeNamesDifficulty1, difficultiesIds.get(0)));
        themesIds.addAll(persistThemesInDifficultyAndGetThemesIds(themeNamesDifficulty2, difficultiesIds.get(1)));
        themesIds.addAll(persistThemesInDifficultyAndGetThemesIds(themeNamesDifficulty3, difficultiesIds.get(2)));

        // Questions
        persistsRandomQuestionsInThemes(themesIds);

        System.out.println("DATA SEEDER WORK: DONE");
    }

    //####################################################################

    // auxs

    private List<Long> persistThemesInDifficultyAndGetThemesIds(List<String> themesNames, Long difficultyId) {
        List<Long> themesIds = new ArrayList<>();
        themesNames.forEach(themeName -> themesIds.add((themeService.saveTheme(new Theme(themeName, randomThemeDescription()), difficultyId)).getId()));
        return themesIds;
    }

    private String randomThemeDescription(){
        int index = random.nextInt(5); // entre 0 y 4

        String[] loremImpsum =
                {
                        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
                        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
                        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
                        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
                        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo."
                };

        return loremImpsum[index];
    }

    private String randomQuestionText(){
        int index = random.nextInt(5); // entre 0 y 4

        String[] loremImpsum =
                {
                        "¿Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua?",
                        "¿Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat?",
                        "¿Quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? ",
                        "¿Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit?",
                        "¿Natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis?"
                };

        return loremImpsum[index];
    }

    private void persistsRandomQuestionsInTheme(Long themeId){
        List<Question> questions = randomQuestionList();
        questions.forEach(question -> questionService.saveQuestion(question, themeId, randomOptionList()));
    }

    private void persistsRandomQuestionsInThemes(List<Long> themesIds){
        themesIds.forEach(this::persistsRandomQuestionsInTheme);
    }

    private String randomQuestionTextNoRepeat(){
        int index = random.nextInt(6); // entre 0 y 5

        String[] loremImpsum =
                {
                        "¿Sed non elit tortor. Mauris ut eros id ex vulputate venenatis in sit amet arcu. Suspendisse nisi justo, facilisis ac ante et, sodales sagittis tellus?",
                        "¿Curabitur tristique nibh eu diam finibus euismod. Nullam porta, ipsum et auctor condimentum, purus urna bibendum dolor, non mattis eros risus non est?",
                        "¿Integer justo nunc, consequat quis placerat et, suscipit sagittis neque. Duis id imperdiet nulla. Phasellus suscipit commodo est et viverra porttitor?",
                        "¿Suspendisse aliquam ut nulla nec finibus. Donec tristique turpis eu eros laoreet ultrices. Nullam vestibulum tincidunt justo. Curabitur viverra justo?",
                        "¿Phasellus a nunc auctor, convallis mi et, blandit urna. Vestibulum non iaculis nulla. Vivamus enim purus, semper id semper sed, gravida eu massa quis?",
                        "¿Aenean quis dignissim diam. Quisque ut nunc consectetur, fermentum sapien vitae, facilisis nulla. Pellentesque eleifend venenatis viverra. Aenean nam?"
                };

        return loremImpsum[index];
    }

    private List<Question> randomQuestionList(){
        Set<Question> set = new HashSet<>();
        addQuestionIf(set, randomQuestionTextNoRepeat());
        addQuestionIf(set, randomQuestionTextNoRepeat());
        addQuestionIf(set, randomQuestionTextNoRepeat());
        addQuestionIf(set, randomQuestionTextNoRepeat());
        addQuestionIf(set, randomQuestionTextNoRepeat());

        return new ArrayList<>(set);
    }

    private void addQuestionIf(Set<Question> questionsSet, String questionText) {
        if(questionsSet.stream().anyMatch(question -> question.getText().equals(questionText))){
            addQuestionIf(questionsSet, randomQuestionTextNoRepeat());
        } else {
            questionsSet.add(createQuestionFor(questionText));
        }
    }

    private Question createQuestionFor(String questionText) {
        return new Question(questionText);
    }

    private String randomAnswerOptionText(){
        int index = random.nextInt(5); // entre 0 y 4

        String[] loremImpsum =
                {
                        "Lorem ipsum dolor in reprehenderit ut labore et dolore magna aliqua varius.",
                        "Excepteur sint dolor sit amet cupidatat non proident sed tempor incididunt.",
                        "Ut enim ad minim veniam in voluptate velit esse cillum dolore magna.",
                        "Duis aute irure dolor in lorem ipsum exercitation ullamco laboris nisi.",
                        "Sed do eiusmod tempor occaecat cupidatat non proident anim laborum nulla."
                };

        return loremImpsum[index];
    }

    private List<Option> randomOptionList(){
        Set<Option> set = new HashSet<>();
        addOptionIf(set, randomAnswerOptionText(), false);
        addOptionIf(set, randomAnswerOptionText(), false);
        addOptionIf(set, randomAnswerOptionText(), false);
        addOptionIf(set, randomAnswerOptionText(), true);

        return new ArrayList<>(set);
    }

    private void addOptionIf(Set<Option> setOp, String op, boolean bool){ // peligrosa, es solo una prueba para no tener texto repetido pero puede llevar a stack overflow en el peor caso...
        if(setOp.stream().anyMatch(option -> option.getText().equals(op))){
            addOptionIf(setOp, randomAnswerOptionText(), bool);
        } else {
            setOp.add(createOptionFor(op, bool));
        }
    }

    private Option createOptionFor(String text, boolean bool){
        if(bool){
            return new CorrectOption(text);
        } else {
            return new FailOption(text);
        }
    }
}
