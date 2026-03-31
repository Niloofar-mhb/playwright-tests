import { test, expect } from "@playwright/test"
import { PageManager } from "../pages/pageManager"

test(" SUCCESS Send *Single Sms By ServiceName TO BUSINESS_ID * ", async ({ page }) => {
    const pm = new PageManager(page);

    const baseUrl = process.env.URL || "";
    await page.goto(baseUrl);

    const username = process.env.APP_USERNAME || "";
    const password = process.env.APP_PASSWORD || ""
    await pm.login.loginWithPodAccount(username,password)

    await pm.sidebar.clickSms()
    await pm.sendSms.sendSingleSmsByBusinessIdByServiceName("ForPlayWrightTest","26490","Send single sms by businessId FROM Playwright :) ")
    
})
