import { Locator, Page } from "@playwright/test";
import { HelperBase } from "../../../helpers/helperBase";

export class SendRequestComponent extends HelperBase {
    private readonly _register: Locator;

    constructor(page: Page) {
        super(page)

        this._register = this.page.getByRole('button', { name: 'ثبت درخواست' });

    }
    async clickRegister() {
        await this._register.click();
    }
}