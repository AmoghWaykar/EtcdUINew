import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { KeyTreeNode } from '../../../shared/models/key-tree-node.model';
import { AppKeyEntry } from '../../../core/models/etcd.models';

@Component({
  selector: 'app-key-tree',
  imports: [KeyTreeComponent, MatIconModule, MatTooltipModule],
  templateUrl: './key-tree.component.html',
  styleUrl: './key-tree.component.scss',
})
export class KeyTreeComponent {
  @Input({ required: true }) node!: KeyTreeNode;
  @Input() selectedPath: string | null = null;
  @Output() readonly pick = new EventEmitter<AppKeyEntry>();

  onNodeClick(n: KeyTreeNode, ev: Event): void {
    if (!n.fullRelativePath || !n.entry) return;
    ev.stopPropagation();
    this.pick.emit(n.entry);
  }

  leafValuePreview(v: string | undefined): string {
    const s = v ?? '';
    if (s.length <= 46) return s;
    return `${s.slice(0, 46)}…`;
  }

  iconFor(n: KeyTreeNode): string {
    return n.fullRelativePath ? 'description' : 'folder';
  }

  trackKey(n: KeyTreeNode): string {
    return `${n.segment}::${n.fullRelativePath ?? ''}`;
  }
}
