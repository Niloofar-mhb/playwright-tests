import {Page } from "@playwright/test";
import { HelperBase } from "../../helpers/helperBase"

export class LoginPage extends HelperBase {

    constructor (page: Page) {
        super(page)
    }

    async loginWithPodAccount(username: string, password: string) {
        await this.page.locator("input[name='identity']").click();
        await this.page.locator("input[name='identity']").fill(username);
        await this.page.locator("input[name='password']").click();
        await this.page.locator("input[name='password']").fill(password);
        await this.page.locator('#authLoginBtn').click();
    }

    // const loginAs = this.page.locator('li[class="mainAccountListEffect ng-scope"]').first();
    // try {
    //   await loginAs.waitFor({ state: 'visible' });
    //   await loginAs.click({ trial: true });
    //   await loginAs.click();
    // } catch {
    //   // element wasn't find
    // }
  

}