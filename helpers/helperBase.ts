//this file uses as inheritance
import { Page } from "playwright-core";

export class HelperBase {
    readonly page: Page

    constructor (page: Page) {
        this.page = page
    }
}