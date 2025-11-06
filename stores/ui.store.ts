import { makeAutoObservable } from 'mobx';

export class UIStore {
  sort: 'PRICE_ASC'|'PRICE_DESC'|'DATA_ASC'|'DATA_DESC' = 'PRICE_ASC';
  filter = { minDataGb: 0, maxPrice: 0, type: undefined as undefined | 'PREPAID' | 'POSTPAID', benefitsInclude: [] as string[] };

  constructor() { makeAutoObservable(this); }

  setSort(s: UIStore['sort']) { this.sort = s; }
  setFilter(partial: Partial<UIStore['filter']>) { Object.assign(this.filter, partial); }
}

export const uiStore = new UIStore();
