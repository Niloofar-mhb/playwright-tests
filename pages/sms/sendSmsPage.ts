import { Page } from '@playwright/test';
import { HelperBase } from '../../helpers/helperBase';

import { SmsSendTypeListComponent } from './components/smsSendTypeListComponent';
import { SmsSettingsTabsComponent } from './components/smsSettingTabsComponent';
import { SmsSubMenuComponent } from './components/smsSubMenuComponent';
import { SmsConfigSelectComponent } from './components/smsConfigSelectComponent'
import { SmsTypeSelectComponent } from './components/smsTypeSelectComponent'
import { SmsSendPriorityComponent } from './components/smsSendPriorityComponent'
import { SmsScheduledComponent } from './components/smsSchaduledComponent';
import { SmsContentInputComponent } from './components/smsContentInputComponent'
import { ReceiverTypeComponent } from './components/recieverTypeComponent';
import { SmsReceiversInputComponent } from './components/smsRecieversInputComponent';
import { SendRequestComponent } from './components/sendRequestComponent';

export class SendSmsPage extends HelperBase {

    private _smsSubMenu?: SmsSubMenuComponent;
    private _sendTypeList?: SmsSendTypeListComponent;
    private _settingTabs?: SmsSettingsTabsComponent;
    private _configSelect?: SmsConfigSelectComponent;
    private _smsTypeSelect?: SmsTypeSelectComponent;
    private _sendPriority?: SmsSendPriorityComponent;
    private _smsSchaduled?: SmsScheduledComponent;
    private _smsContetnt?: SmsContentInputComponent;
    private _receiverType?: ReceiverTypeComponent;
    private _receiversInput?: SmsReceiversInputComponent;
    private _sendRequest?: SendRequestComponent

    constructor(page: Page) {
        super(page);
    }

    //زیر منو ارسال پیامک
    get smsSubMenu() {
        return this._smsSubMenu ??= new SmsSubMenuComponent(this.page)
    }
    // زیرمنوهای ارسال پیامک
    get sendTypes() {
        return this._sendTypeList ??= new SmsSendTypeListComponent(this.page);
    }

    //ارسال پیامک با  تنظیمات شخصی یا تنظیمات اختصاص داده شده
    get settingTabs() {
        return this._settingTabs ??= new SmsSettingsTabsComponent(this.page)
    }

    //انتخاب تامین کننده ارسال پیامک
     get smsConfig() {
        return this._configSelect ??= new SmsConfigSelectComponent(this.page)
    }

    //انتخاب نوع پیامک
     get smsType() {
        return this._smsTypeSelect ??= new SmsTypeSelectComponent(this.page)
    }

    //تعیین الویت پیام
     get smsPriority() {
        return this._sendPriority ??= new SmsSendPriorityComponent(this.page)
    }

    //تعیین زمانبندی
     get smsSchaduled() {
        return this._smsSchaduled ??= new SmsScheduledComponent(this.page)
    }

    //متن پیامک
     get smsContent() {
        return this._smsContetnt ??= new SmsContentInputComponent(this.page)
    }

    //نوع گیرنده
     get recieverType() {
        return this._receiverType ??= new ReceiverTypeComponent(this.page)
    }

    //لیست گیرندگان پیام
     get smsRecievers() {
        return this._receiversInput ??= new SmsReceiversInputComponent(this.page)
    }

    //دکمه ثبت درخواست
     get sendRequest() {
        return this._sendRequest ??= new SendRequestComponent(this.page)
    }

    //ارسال پیامک ساده با موبایل با نام سرویس دهنده
    async sendSingleSmsByMobileByServiceName(configName :string ,recieverMobile: string, content: string) {
        
        await this.smsSubMenu.openSmsPage();
        await this.sendTypes.selectSendGroup();

        await this.settingTabs.openPersonalSettings();
        await this.smsConfig.select(configName);
        await this.smsContent.fillContent(content);
        await this.recieverType.selectMobile();
        await this.smsRecievers.enterMobile(recieverMobile);
        await this.sendRequest.clickRegister();

    }

    //ارسال پیامک ساده با شناسه اس‌اس‌او با نام سرویس دهنده
    async sendSingleSmsBySsoIdByServiceName(configName :string ,recieverSsoId: string, content: string) {
        
        await this.smsSubMenu.openSmsPage();
        await this.sendTypes.selectSendGroup();

        await this.settingTabs.openPersonalSettings();
        await this.smsConfig.select(configName);
        await this.smsContent.fillContent(content);
        await this.recieverType.selectSSO();
        await this.smsRecievers.enterSsoId(recieverSsoId);
        await this.sendRequest.clickRegister();

    }

    //ارسال پیامک ساده با شناسه کاربر با نام سرویس دهنده
    async sendSingleSmsByUserIdByServiceName(configName :string ,recieverUserId: string, content: string) {
        
        await this.smsSubMenu.openSmsPage();
        await this.sendTypes.selectSendGroup();

        await this.settingTabs.openPersonalSettings();
        await this.smsConfig.select(configName);
        await this.smsContent.fillContent(content);
        await this.recieverType.selectUserId();
        await this.smsRecievers.enterUserId(recieverUserId);
        await this.sendRequest.clickRegister();

    }

    //ارسال پیامک ساده با شناسه کسب و کار با نام سرویس دهنده
    async sendSingleSmsByBusinessIdByServiceName(configName :string ,recieverBusinessId: string, content: string) {
        
        await this.smsSubMenu.openSmsPage();
        await this.sendTypes.selectSendGroup();

        await this.settingTabs.openPersonalSettings();
        await this.smsConfig.select(configName);
        await this.smsContent.fillContent(content);
        await this.recieverType.selectBusinessId();
        await this.smsRecievers.enterBusinessId(recieverBusinessId);
        await this.sendRequest.clickRegister();

    }

     //ارسال پیامک گروهی یا موبایل با فایل اکسل با نام سرویس دهنده
    async sendGroupSmsByMobileByServiceName(configName :string ,fileName: string, content: string) {
        
        await this.smsSubMenu.openSmsPage();
        await this.sendTypes.selectSendGroupExcel();

        await this.settingTabs.openPersonalSettings();
        await this.smsConfig.select(configName);
        await this.smsContent.fillContent(content);
        await this.recieverType.selectMobile();
        await this.smsRecievers.uploadFile(fileName)
        await this.sendRequest.clickRegister();

    }

    //ارسال پیامک گروهی نظیر به نظیر با موبایل- فایل اکسل با نام سرویس دهنده
    async sendGroupSmsP2PByMobileByServiceName(configName :string ,fileName: string) {
        
        await this.smsSubMenu.openSmsPage();
        await this.sendTypes.selectSendGroupP2P();

        await this.settingTabs.openPersonalSettings();
        await this.smsConfig.select(configName);
        await this.recieverType.selectMobile();
        await this.smsRecievers.uploadFile(fileName);
        await this.sendRequest.clickRegister();

    }

    //ارسال پیامک انبوه با موبایل- با نام سرویس دهنده
    async sendBulkSmsByMobileByServiceName(configName :string ,fileName: string, content : string) {
        
        await this.smsSubMenu.openSmsPage();
        await this.sendTypes.selectSendBulk();

        await this.settingTabs.openPersonalSettings();
        await this.smsConfig.select(configName);
        await this.smsPriority.selectHighPriority();
        await this.smsContent.fillContent(content);
        await this.recieverType.selectMobile();
        await this.smsRecievers.uploadFile(fileName);
        await this.sendRequest.clickRegister();

    }

    //ارسال پیامک انبوه با زمانبندی با موبایل- با نام سرویس دهنده
    async sendBulkSchaduleSmsByMobileByServiceName(configName :string ,fileName: string, content : string,date : string) {
        
        await this.smsSubMenu.openSmsPage();
        await this.sendTypes.selectSendBulk();

        await this.settingTabs.openPersonalSettings();
        await this.smsConfig.select(configName);
        await this.smsPriority.selectHighPriority();
        // await this.smsSchaduled.pickDate(day);
        // await this.smsSchaduled.pickTime(hour,min);
        await this.smsSchaduled.setScheduleValue(date)
        await this.smsContent.fillContent(content);
        await this.recieverType.selectMobile();
        await this.smsRecievers.uploadFile(fileName);
        await this.sendRequest.clickRegister();

    }
}