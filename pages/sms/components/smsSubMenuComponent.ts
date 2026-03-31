import { Page, Locator } from '@playwright/test';
import { HelperBase } from '../../../helpers/helperBase';

export class SmsSubMenuComponent extends HelperBase {

  private readonly _root: Locator;

  private readonly _sms: Locator;
  private readonly _providers: Locator;
  private readonly _clients: Locator;
  private readonly _smsTypes: Locator;
  private readonly _scheduling: Locator;
  private readonly _bulkRequests: Locator;
  private readonly _scheduledBulkRequests: Locator;
  private readonly _runningRequests: Locator;

  constructor(page: Page) {
    super(page);

    this._root = page.locator('div.MuiBox-root.muirtl-nnskpe');

    this._sms = this.page.locator('a[href="/user/services/sms"]');
    this._providers = this._root.locator('a[href="/user/services/sms/configs/service-providers"]');
    this._clients = this._root.locator('a[href="/user/services/sms/configs/client"]');
    this._smsTypes = this._root.locator('a[href="/user/services/sms/configs/sms-types"]');
    this._scheduling = this._root.locator('a[href="/user/services/sms/bulk"]');
    this._bulkRequests = this._root.locator('a[href="/user/services/bulk-sms"]');
    this._scheduledBulkRequests = this._root.locator('a[href="/user/services/bulk-scheduled-sms"]');
    this._runningRequests = this._root.locator('a[href="/user/services/sms/requests-enqueued"]');
  }

  // ---- public actions ----

  async openSmsPage() {
    await this._sms.waitFor({ state: 'visible' });
    await this._sms.click();
  }

  async openProviders() {
    await this._providers.click();
  }

  async openClients() {
    await this._clients.click();
  }

  async openSmsTypes() {
    await this._smsTypes.click();
  }

  async openScheduling() {
    await this._scheduling.click();
  }

  async openBulkRequests() {
    await this._bulkRequests.click();
  }

  async openScheduledBulkRequests() {
    await this._scheduledBulkRequests.click();
  }

  async openRunningRequests() {
    await this._runningRequests.click();
  }
}