import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  OnInit,
  signal,
  computed,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, tap } from 'rxjs';
import { LoadStateService } from '@/app/core/services/load-state/load-state.service';
import { RegisteredTheme, ThemeSummary } from '@/app/shared/types/gameTheme';
import { ThemeSearchService } from '../../services/theme-search.service';

const DEBOUNCE_MS = 300;
const PAGE_SIZE = 10;

@Component({
  selector: 'app-theme-combobox',
  imports: [ReactiveFormsModule],
  providers: [ThemeSearchService, LoadStateService],
  templateUrl: './theme-combobox.html',
  styleUrls: ['../../../../../shared/styles/field.css', './theme-combobox.css'],
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'close()',
  },
})
export class ThemeCombobox implements OnInit {
  levelId = input<number | null>(null);
  query = input.required<FormControl<string>>();
  selected = input.required<FormControl<ThemeSummary | null>>();

  private searchService = inject(ThemeSearchService);
  private destroyRef = inject(DestroyRef);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected open = signal(false);
  protected themes = signal<RegisteredTheme[]>([]);
  protected total = signal(0);
  protected loaded = signal(false);
  protected loading = signal(false);
  protected hasMore = computed(() => this.themes().length < this.total());

  private page = 0;
  /** Cambia en cada busqueda nueva: las respuestas de busquedas anteriores se descartan. */
  private generation = 0;

  ngOnInit() {
    this.query()
      .valueChanges.pipe(
      tap((text) => {
        this.open.set(true);
        this.dropSelectionIfChanged(text);
      }),
      debounceTime(DEBOUNCE_MS),
      takeUntilDestroyed(this.destroyRef),
    )
      .subscribe((text) => this.reload(text));
  }

  protected openList() {
    this.open.set(true);
    this.reload(this.query().value);
  }

  protected toggle() {
    if (this.open()) {
      this.close();
    } else {
      this.openList();
    }
  }

  protected loadMore() {
    if (this.loading() || !this.hasMore()) return;
    this.fetch(this.query().value, this.page + 1, true);
  }

  protected select(theme: RegisteredTheme) {
    this.selected().setValue({ id: theme.id, name: theme.name });
    this.query().setValue(theme.name, { emitEvent: false });
    this.close();
  }

  protected isSelected(theme: RegisteredTheme): boolean {
    return this.selected().value?.id === theme.id;
  }

  protected onDocumentClick(event: MouseEvent) {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }

  protected close() {
    this.open.set(false);
  }

  /** Escribir sobre una tematica elegida la deselecciona, salvo que el texto siga siendo su nombre. */
  private dropSelectionIfChanged(text: string) {
    if (text !== this.selected().value?.name) {
      this.selected().setValue(null);
    }
  }

  /** Empieza una busqueda desde la primera tanda. */
  private reload(text: string) {
    this.generation++;
    this.themes.set([]);
    this.total.set(0);
    this.loaded.set(false);
    this.loading.set(false);
    this.fetch(text, 0, false);
  }

  private fetch(text: string, page: number, append: boolean) {
    const levelId = this.levelId();
    if (levelId === null) return;

    const generation = this.generation;
    const name = text.trim();
    this.loading.set(true);

    this.searchService.search(levelId, name, page, PAGE_SIZE, (result) => {
      if (generation !== this.generation) return;

      this.page = page;
      this.total.set(result.totalElements);
      this.themes.update((current) => (append ? [...current, ...result.content] : result.content));
      this.loaded.set(true);
      this.loading.set(false);
    });
  }
}
