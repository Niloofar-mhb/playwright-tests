import { Page, Locator } from '@playwright/test';
import { HelperBase } from '../../../helpers/helperBase';

export class ReceiverTypeComponent extends HelperBase {

  private readonly _receiverMobile: Locator;
  private readonly _receiverSSO: Locator;
  private readonly _receiverUserId: Locator;
  private readonly _receiverBusinessId: Locator;

  constructor(page: Page) {
    super(page);

    this._receiverMobile     = page.locator('[data-cy="button-recieverTypeMobile"]');
    this._receiverSSO        = page.locator('[data-cy="button-recieverTypeSSO"]');
    this._receiverUserId     = page.locator('[data-cy="button-recieverTypeUser"]');
    this._receiverBusinessId = page.locator('[data-cy="button-recieverTypeBusinessIds"]');
  }

  async selectMobile() {
    await this._receiverMobile.click();
  }

  async selectSSO() {
    await this._receiverSSO.click();
  }

  async selectUserId() {
    await this._receiverUserId.click();
  }

  async selectBusinessId() {
    await this._receiverBusinessId.click();
  }
}