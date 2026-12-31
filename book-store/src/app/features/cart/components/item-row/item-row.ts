import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartItem, CurrentItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-item-row',
  imports: [],
  templateUrl: './item-row.html',
  styleUrl: './item-row.scss',
})
export class ItemRow {
  @Input() item: CurrentItem | null = null;
  @Output() add = new EventEmitter<void>();
  @Output() decrease = new EventEmitter<void>();
  @Output() remove = new EventEmitter<void>();

  onAdd() {
    this.add.emit();
  }
  onDecrease() {
    this.decrease.emit();
  }
  onRemove() {
    this.remove.emit();
  }
}
