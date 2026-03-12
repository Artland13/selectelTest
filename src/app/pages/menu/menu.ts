import { Component, computed, signal } from '@angular/core';
import { Checkbox } from '../../entity/checkbox/checkbox';

interface MenuTable {
  id: number;
  title: string;
  items: TableItem[];
}

interface TableItem {
  id: number;
  title: string;
  value: number;
  checked: boolean;
}

@Component({
  selector: 'app-home',
  imports: [Checkbox],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  private data: MenuTable[] = [
    {
      id: 1,
      title: 'Тип 1',
      items: [
        { id: 101, title: 'Item 1', value: 150, checked: false },
        { id: 102, title: 'Item 2', value: 150, checked: true },
        { id: 103, title: 'Item 3', value: 150, checked: false },
        { id: 104, title: 'Item 4', value: 200, checked: false },
        { id: 105, title: 'Item 5', value: 180, checked: false },
      ],
    },
    {
      id: 2,
      title: 'Тип 2',
      items: [
        { id: 201, title: 'Item 1', value: 250, checked: false },
        { id: 202, title: 'Item 2', value: 300, checked: false },
        { id: 203, title: 'Item 3', value: 280, checked: false },
      ],
    },
    {
      id: 3,
      title: 'Тип 3',
      items: [
        { id: 301, title: 'Item 1', value: 450, checked: false },
        { id: 302, title: 'Item 2', value: 550, checked: false },
        { id: 303, title: 'Item 3', value: 420, checked: false },
      ],
    },
  ];

  tables = signal<MenuTable[]>(this.data);
  activeTableIndex = signal<number>(0);

  activeTable = computed<MenuTable | undefined>(() => {
    const tables = this.tables();
    const index = this.activeTableIndex();
    return tables.length > index ? tables[index] : undefined;
  });

  checkedList = computed(() => {
    const active = this.activeTable();
    return active ? active.items.filter((item) => item.checked) : [];
  });

  totalSelectedCount = computed(() => {
    return this.checkedList().length;
  });

  totalOrderSum = computed(() => {
    return this.checkedList().reduce((acc, item) => acc + item.value, 0);
  });

  setActiveTable(index: number) {
    this.activeTableIndex.set(index);
  }

  title = computed(() => {
    return this.activeTable()?.title ?? '';
  });

  onCheckboxChange(itemId: number, checked: boolean) {
    this.tables.update((tables) => {
      const newTables = [...tables];
      const currentTableIndex = this.activeTableIndex();
      const table = { ...newTables[currentTableIndex] };
      table.items = table.items.map((item) => (item.id === itemId ? { ...item, checked } : item));
      newTables[currentTableIndex] = table;
      return newTables;
    });
  }
}
