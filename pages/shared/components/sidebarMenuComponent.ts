import { Locator, Page } from "@playwright/test";
import { HelperBase } from "../../../helpers/helperBase"

export class SidebarMenuComponent extends HelperBase {

    readonly menuItems: Locator

    constructor(page: Page) {
        super(page);
        this.menuItems = page.locator("div.MuiBox-root.muirtl-dc85i7 li");
    }

    async clickHomePage() {
        await this.menuItems.nth(0).click();
    }

    async clickEvents() {
        await this.menuItems.nth(1).click();
    }

    async clickSms() {
        // await this.page.locator('li[class*="MuiListItem-root MuiListItem-gutters MuiListItem-padding"]').nth(3).click();
        await this.menuItems.nth(2).click();

    }

    async clickEmail() {
        await this.menuItems.nth(3).click();
    }

    async clickPush() {
        await this.menuItems.nth(4).click();
    }

    async clickSocialMedia() {
        await this.menuItems.nth(5).click();
    }

    async clickManageConfigs() {
        await this.menuItems.nth(6).click();
    }
}