import {
  Component,
  ElementRef,
  HostListener,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  output,
  signal
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface SelectOption {
  value: string;
  label: string;
  group?: string;
}

export interface GroupedSelectOptions {
  groupName: string;
  options: SelectOption[];
}

@Component({
  selector: 'app-select',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Select),
      multi: true,
    },
  ],
  template: `
    <div class="select-group" [class.is-open]="isOpen()">
      @if (label()) {
        <label [for]="id()" class="select-label">
          {{ label() }}
          @if (required()) { <span class="required-star">*</span> }
        </label>
      }

      <div class="select-wrapper">
        <button
          type="button"
          [id]="id()"
          class="select-trigger"
          [class.is-invalid]="errorMessage()"
          [class.is-placeholder]="!selectedValue()"
          [disabled]="disabled()"
          (click)="toggleOpen()">
          <span class="trigger-text" [title]="selectedLabel() || placeholder()">
            {{ selectedLabel() || placeholder() }}
          </span>
          <i class="bi bi-chevron-down chevron-icon" [class.rotated]="isOpen()"></i>
        </button>

        @if (isOpen() && !disabled()) {
          <div class="select-dropdown-menu" role="listbox">
            @if (groupedOptions().length > 0) {
              @for (grp of groupedOptions(); track grp.groupName) {
                @if (grp.groupName !== '__ungrouped__') {
                  <div class="dropdown-group-header" [title]="grp.groupName">
                    {{ grp.groupName }}
                  </div>
                }
                @for (opt of grp.options; track opt.value) {
                  <div
                    class="dropdown-option"
                    [class.is-selected]="opt.value === selectedValue()"
                    [title]="opt.label"
                    (click)="selectOption(opt)">
                    <span class="option-label">{{ opt.label }}</span>
                    @if (opt.value === selectedValue()) {
                      <i class="bi bi-check2 check-icon"></i>
                    }
                  </div>
                }
              }
            } @else {
              <div class="dropdown-empty">No options available</div>
            }
          </div>
        }
      </div>

      @if (errorMessage()) {
        <span class="error-msg">{{ errorMessage() }}</span>
      }
    </div>
  `,
  styles: [`
    .select-group {
      display: flex;
      flex-direction: column;
      gap: 0.375rem;
      margin-bottom: 0;
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
      position: relative;
    }

    .select-label {
      font-size: clamp(0.8rem, 0.8vw + 0.55rem, 0.875rem);
      font-weight: 600;
      color: #334155;
    }

    .required-star {
      color: #dc2626;
      margin-left: 2px;
    }

    .select-wrapper {
      position: relative;
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }

    .select-trigger {
      width: 100%;
      max-width: 100%;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      padding: clamp(0.5rem, 1.2vw, 0.625rem) clamp(0.65rem, 1.5vw, 0.875rem);
      font-size: clamp(0.875rem, 1vw + 0.6rem, 0.95rem);
      border: 1px solid #cbd5e1;
      border-radius: clamp(0.375rem, 1vw, 0.5rem);
      outline: none;
      background-color: #ffffff;
      color: #0f172a;
      font-family: inherit;
      cursor: pointer;
      text-align: left;
      transition: border-color 0.2s, box-shadow 0.2s;

      &:focus, &:focus-visible {
        border-color: #2563eb;
        box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
      }

      &.is-placeholder {
        color: #94a3b8;
      }

      &.is-invalid {
        border-color: #dc2626;
        &:focus {
          box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.15);
        }
      }

      &:disabled {
        background-color: #f1f5f9;
        cursor: not-allowed;
        opacity: 0.7;
      }
    }

    .trigger-text {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex: 1;
      min-width: 0;
    }

    .chevron-icon {
      font-size: 0.8rem;
      color: #64748b;
      transition: transform 0.2s ease;
      flex-shrink: 0;

      &.rotated {
        transform: rotate(180deg);
        color: #2563eb;
      }
    }

    .select-dropdown-menu {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
      width: 100%;
      max-width: 100%;
      box-sizing: border-box;
      z-index: 1000;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 0.5rem;
      box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.15), 0 8px 10px -6px rgba(15, 23, 42, 0.08);
      max-height: 240px;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 0.25rem 0;
      animation: fadeInDown 0.15s ease-out;
    }

    @keyframes fadeInDown {
      from {
        opacity: 0;
        transform: translateY(-4px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .dropdown-group-header {
      font-size: 0.725rem;
      font-weight: 700;
      color: #475569;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 0.5rem 0.75rem 0.25rem;
      background-color: #f8fafc;
      border-top: 1px solid #f1f5f9;
      border-bottom: 1px solid #f1f5f9;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
      box-sizing: border-box;

      &:first-child {
        border-top: none;
      }
    }

    .dropdown-option {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      padding: 0.55rem 0.75rem;
      font-size: 0.875rem;
      color: #334155;
      cursor: pointer;
      transition: background-color 0.15s, color 0.15s;
      max-width: 100%;
      box-sizing: border-box;

      &:hover {
        background-color: #eff6ff;
        color: #1d4ed8;
      }

      &.is-selected {
        background-color: #dbeafe;
        color: #1e40af;
        font-weight: 600;
      }
    }

    .option-label {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex: 1;
      min-width: 0;
    }

    .check-icon {
      font-size: 0.9rem;
      color: #2563eb;
      flex-shrink: 0;
    }

    .dropdown-empty {
      padding: 0.75rem;
      font-size: 0.85rem;
      color: #94a3b8;
      text-align: center;
    }

    .error-msg {
      font-size: 0.775rem;
      color: #dc2626;
      font-weight: 500;
    }
  `]
})
export class Select implements ControlValueAccessor {
  private elementRef = inject(ElementRef);

  id = input<string>('select-' + Math.random().toString(36).substring(2, 9));
  label = input<string>('');
  placeholder = input<string>('-- Select --');
  required = input<boolean>(false);
  disabled = input<boolean>(false);
  errorMessage = input<string | null>(null);
  options = input<SelectOption[]>([]);
  value = input<string>('');

  valueChange = output<string>();

  selectedValue = signal<string>('');
  isOpen = signal<boolean>(false);

  constructor() {
    effect(() => {
      const val = this.value();
      if (val !== undefined && val !== null) {
        this.selectedValue.set(val);
      }
    });
  }

  private onChange: (val: string) => void = () => {};
  private onTouched: () => void = () => {};

  groupedOptions = computed<GroupedSelectOptions[]>(() => {
    const opts = this.options();
    const groupsMap = new Map<string, SelectOption[]>();

    for (const opt of opts) {
      const groupName = opt.group || '__ungrouped__';
      if (!groupsMap.has(groupName)) {
        groupsMap.set(groupName, []);
      }
      groupsMap.get(groupName)!.push(opt);
    }

    const result: GroupedSelectOptions[] = [];
    for (const [groupName, options] of groupsMap.entries()) {
      result.push({ groupName, options });
    }
    return result;
  });

  selectedLabel = computed<string>(() => {
    const val = this.selectedValue();
    if (!val) return '';
    const match = this.options().find(o => o.value === val);
    return match ? match.label : val;
  });

  toggleOpen() {
    if (this.disabled()) return;
    this.isOpen.update(prev => !prev);
    if (this.isOpen()) {
      this.onTouched();
    }
  }

  selectOption(option: SelectOption) {
    this.selectedValue.set(option.value);
    this.isOpen.set(false);
    this.onChange(option.value);
    this.valueChange.emit(option.value);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isOpen.set(false);
    }
  }

  writeValue(value: any): void {
    this.selectedValue.set(value || '');
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
}
