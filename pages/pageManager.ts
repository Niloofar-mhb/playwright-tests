import { Page } from '@playwright/test';
import { LoginPage } from './login/loginPage';
import { SidebarMenuComponent } from './shared/components/sidebarMenuComponent';
import { SendSmsPage } from './sms/sendSmsPage';


export class PageManager {

  constructor(private readonly page: Page) {}

  private _login?: LoginPage;
  private _sidebar?: SidebarMenuComponent;
  private _sendSms?: SendSmsPage;

  get login() {
    return this._login ??= new LoginPage(this.page);
  }

  get sidebar() {
    return this._sidebar ??= new SidebarMenuComponent(this.page);
  }

  get sendSms() {
    return this._sendSms ??= new SendSmsPage(this.page);
  }
}