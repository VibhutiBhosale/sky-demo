import { makeAutoObservable } from 'mobx';
export class UserStore {
  token: string | null = null;
  regionCode: string | null = null;
  constructor() { makeAutoObservable(this); }
  setToken(t: string | null) { this.token = t; }
  setRegion(code: string) { this.regionCode = code; document.cookie = `region=${code};path=/;max-age=31536000`; }
}
export const userStore = new UserStore();
