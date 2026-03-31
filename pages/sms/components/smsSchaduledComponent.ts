// import { Page, Locator } from "@playwright/test";
// import { HelperBase } from "../../../helpers/helperBase";


// export class SmsSchaduledComponent extends HelperBase {

//     private readonly _inputDateTime: Locator;
//     private readonly _calendarButton: Locator;
//     private readonly _days: Locator;
//     private readonly _timeClock: Locator;

//     constructor(page: Page) {
//         super(page);

//         this._inputDateTime = page.locator('input[placeholder="زمانبندی"]');
//         this._calendarButton = page.locator('button[aria-label="تاریخ را انتخاب کنید"]');
//         this._days = page.locator('.MuiPickersDay-root:not(.Mui-disabled)');
//         this._timeClock = page.locator('.MuiClockNumber-root');
//     }

//     /**
//      * روش ۱: انتخاب واقعی تاریخ از طریق تقویم
//      */
//     async pickDate(day: string) {
//         await this._calendarButton.click();
//         await this._days.filter({ hasText: day }).first().click();
//     }

//     /**
//      * روش ۲: انتخاب واقعی ساعت از طریق ساعت گرد
//      */
//     async pickTime(hour: string, minute: string) {
//         // انتخاب ساعت
//         await this._timeClock.filter({ hasText: hour }).first().click();
//         // انتخاب دقیقه
//         await this._timeClock.filter({ hasText: minute }).first().click();
//     }


// }

import { Page, Locator } from '@playwright/test';
import { HelperBase } from '../../../helpers/helperBase';

export class SmsScheduledComponent extends HelperBase {
  private readonly _scheduleInput: Locator;

  constructor(page: Page) {
    super(page);

    // همان input هدف (readonly)
    this._scheduleInput = this.page.locator('input[placeholder="زمانبندی"]');
  }

  /**
   * ست کردن مستقیم مقدار value در input
   * تاریخ و ساعت به صورت پویا
   * مثال ورودی: "۱۴۰۴/۰۹/۱۹ ۱۴:۳۰"
   */
  async setScheduleValue(dateTimeValue: string) {
    await this._scheduleInput.evaluate((el, value) => {
      (el as HTMLInputElement).value = value as string;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }, dateTimeValue);
  }
}