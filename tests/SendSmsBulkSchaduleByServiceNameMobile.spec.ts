import { test, expect } from "@playwright/test"
import { PageManager } from "../pages/pageManager"

test(" SUCCESS Send *Bulk Sms By ServiceName to Mobile Numbers * ", async ({ page }) => {
    const pm = new PageManager(page);

    const baseUrl = process.env.URL || "";
    await page.goto(baseUrl);

    const username = process.env.APP_USERNAME || "";
    const password = process.env.APP_PASSWORD || ""
    await pm.login.loginWithPodAccount(username,password)

    await pm.sidebar.clickSms()
    await pm.sendSms.sendBulkSchaduleSmsByMobileByServiceName("ForPlayWrightTest","mobileNumbers.txt","Send bulk schadule sms by mobile FROM Playwright :) ","۱۴۰۴/۰۹/۱۹ ۱۴:۳۰")
    
})
