import { Page, Locator } from '@playwright/test';
import { HelperBase } from '../../../helpers/helperBase';

export class SmsSendTypeListComponent extends HelperBase {

  private readonly _root: Locator;

  private readonly _sendGroup: Locator;
  private readonly _sendGroupExcel: Locator;
  private readonly _sendGroupP2P: Locator;
  private readonly _sendBulk: Locator;
  private readonly _sendAdvertise: Locator;

  constructor(page: Page) {
    super(page);

    this._root = page.locator('div[data-cy="list-SMSSentTypes"]');

    this._sendGroup = this._root.getByText('ارسال گروهی', { exact: true });
    this._sendGroupExcel = this._root.getByText('ارسال گروهی(فایل اکسل)', { exact: true });
    this._sendGroupP2P = this._root.getByText('ارسال گروهی نظیر به نظیر(فایل اکسل)', { exact: true });
    this._sendBulk = this._root.getByText('ارسال پیامک انبوه', { exact: true });
    this._sendAdvertise = this._root.getByText('ارسال پیامک تبلیغاتی', { exact: true });
  }

  async selectSendGroup() {
    await this._sendGroup.click();
  }

  async selectSendGroupExcel() {
    await this._sendGroupExcel.waitFor({ state: 'visible' });
    await this._sendGroupExcel.click();
  }

  async selectSendGroupP2P() {
    await this._sendGroupP2P.click();
  }

  async selectSendBulk() {
    await this._sendBulk.click();
  }

  async selectSendAdvertise() {
    await this._sendAdvertise.click();
  }
}