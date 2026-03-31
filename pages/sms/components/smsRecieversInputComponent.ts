import { Page, Locator } from '@playwright/test';
import { HelperBase } from '../../../helpers/helperBase';
import * as path from 'path';

export class SmsReceiversInputComponent extends HelperBase {

  private readonly _mobileInput: Locator;
  private readonly _ssoIdInput: Locator;
  private readonly _userIdInput: Locator;
  private readonly _businessIdInput: Locator;
  private readonly _fileInput: Locator;

  constructor(page: Page) {
    super(page);

    this._mobileInput = this.page.getByPlaceholder('شماره همراه');
    this._ssoIdInput = this.page.getByPlaceholder('شناسه SSO ...');
    this._userIdInput = this.page.getByPlaceholder('شناسه کاربری ...');
    this._businessIdInput = this.page.getByPlaceholder('شناسه کسب‌و‌کار ...');

    // ورودی فایل
    this._fileInput = this.page.locator('input[type="file"]').first();
    
  }

  // ورود شماره تکی
  async enterMobile(mobile: string) {
    await this._mobileInput.fill(mobile);
    await this._mobileInput.press('Enter');
  }

  // ورود شناسه SSO
  async enterSsoId(ssoId: string) {
    await this._ssoIdInput.fill(ssoId);
    await this._ssoIdInput.press('Enter');
  }

  // ورود شناسه کاربری
  async enterUserId(userId: string) {
    await this._userIdInput.fill(userId);
    await this._userIdInput.press('Enter');
  }

  // ورود شناسه کسب‌وکار
  async enterBusinessId(businessId: string) {
    await this._businessIdInput.fill(businessId);
    await this._businessIdInput.press('Enter');
  }

  /*
   * آپلود فایل
   * انتظار دارد فایل در مسیر template-files باشد
  */
  async uploadFile(fileName: string) {
    const filePath = path.join(process.cwd(), 'template-files', fileName);
    await this._fileInput.setInputFiles(filePath);
  }
}