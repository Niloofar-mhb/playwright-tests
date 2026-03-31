import { Page, Locator } from '@playwright/test';
import { HelperBase } from '../../../helpers/helperBase';

export class SmsConfigSelectComponent extends HelperBase {

  private readonly _root: Locator;
  private readonly _searchInput: Locator;

  constructor(page: Page) {
    super(page);

    // عنصر متن "تامین کننده مورد نظر را انتخاب کنید"
    this._root = this.page.getByText('تامین کننده مورد نظر را انتخاب کنید');

    // ورودی جستجو
    this._searchInput = this.page.getByPlaceholder('جستجوی تامین کننده بر اساس سرشماره');
  }

  /** 
   * انتخاب تامین‌کننده از لیست
   * مثال: await supplier.select("real_Atieh")
   */
  async select(configName: string) {
    await this._root.click();
    await this._searchInput.click();

    // در صورت نیاز: await this._searchInput.fill(configName);
    await this.page.getByText(configName, { exact: true }).click();
  }
}