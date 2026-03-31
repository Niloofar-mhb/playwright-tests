import { Page, Locator } from '@playwright/test';
import { HelperBase } from '../../../helpers/helperBase';

export class SmsContentInputComponent extends HelperBase {

    private readonly _textarea: Locator;

    constructor(page: Page) {
        super(page);

        this._textarea = this.page.getByPlaceholder('متن پیامک را وارد کنید');
    }

    // وارد کردن متن پیامک
    async fillContent(message: string) {
        await this._textarea.fill(message);
    }
    
    //پاک کردن متن
    async clear() {
        await this._textarea.clear();
    }
}