import { Page, Locator } from '@playwright/test';
import { HelperBase } from '../../../helpers/helperBase';

export class SmsSettingsTabsComponent extends HelperBase {

  private readonly _personalTab: Locator;
  private readonly _dedicatedTab: Locator;

  constructor(page: Page) {
    super(page);

    this._personalTab = this.page.getByRole('tab', { name: 'تنظیمات شخصی' });
    this._dedicatedTab = this.page.getByRole('tab', { name: 'تنظیمات اختصاص داده شده' });
  }

  async openPersonalSettings() {
    await this._personalTab.click();
    await this._personalTab.waitFor({ state: 'visible' });
  }

  async openDedicatedSettings() {
    await this._dedicatedTab.click();
    await this._dedicatedTab.waitFor({ state: 'visible' });
  }
}