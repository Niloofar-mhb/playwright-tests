import { Page, Locator } from '@playwright/test';
import { HelperBase } from '../../../helpers/helperBase';

export class SmsTypeSelectComponent extends HelperBase {

  private readonly _dropdown: Locator;
  private readonly _listContainer: Locator;

  constructor(page: Page) {
    super(page);

    // Dropdown اصلی
    this._dropdown = this.page.getByText('نوع پیامک مورد نظر خود را انتخاب کنید');

    // لیست بازشونده (Menu)
    this._listContainer = this.page.locator('ul[role="listbox"]');
  }

  /**
   * انتخاب نوع پیامک
   * مثال:
   * await smsType.select("testzohre")
   */
  async select(typeName: string) {
    await this._dropdown.click();
    await this._listContainer.waitFor({ state: 'visible' });
    await this._listContainer.getByText(typeName, { exact: true }).click();
  }
}