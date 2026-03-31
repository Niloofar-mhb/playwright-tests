import { Page, Locator } from '@playwright/test';
import { HelperBase } from '../../../helpers/helperBase';

export class SmsSendPriorityComponent extends HelperBase {

    private readonly _priorityDropdown: Locator;
    private readonly _highOption: Locator;
    private readonly _lowOption: Locator;

    constructor(page: Page) {
        super(page);

        this._priorityDropdown = page.locator('#mui-component-select-priorityId');

        // منو هنگام باز شدن در DOM ظاهر می‌شود، پس locator مستقیم روی متن گزینه‌ها تعریف می‌شود
        this._highOption = page.getByText('بالا', { exact: true });
        this._lowOption = page.getByText('پایین', { exact: true });
    }

    async openDropdown() {
        await this._priorityDropdown.click();
    }

    async selectHighPriority() {
        await this.openDropdown();
        await this._highOption.click();
    }

    async selectLowPriority() {
        await this.openDropdown();
        await this._lowOption.click();
    }
}