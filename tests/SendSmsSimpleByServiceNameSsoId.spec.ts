import { test, expect } from "@playwright/test"
import { PageManager } from "../pages/pageManager"

test(" SUCCESS Send *Single Sms By ServiceName TO SSO_ID * ", async ({ page }) => {
    const pm = new PageManager(page);

    const baseUrl = process.env.URL || "";
    await page.goto(baseUrl);

    const username = process.env.APP_USERNAME || "";
    const password = process.env.APP_PASSWORD || ""
    await pm.login.loginWithPodAccount(username,password)

    await pm.sidebar.clickSms()
    await pm.sendSms.sendSingleSmsBySsoIdByServiceName("ForPlayWrightTest","20652266","Send single sms by ssoId FROM Playwright :) ")
    
})
