import { expect, FrameLocator, Locator, Page } from "playwright/test";
import { BasePage } from "../BasePage";

export class iFramePage extends BasePage{
    readonly url = "/iframe";
    readonly iframeHeading: Locator;
    readonly iframeEditor: Locator;
    readonly iframe: FrameLocator;

    constructor(page: Page){
        super(page);

        this.iframe = page.frameLocator('#mce_0_ifr');
        this.iframeEditor = this.iframe.locator('body#tinymce');
        this.iframeHeading = page.locator('.example h3');
    }

    async goto(){
        await this.page.goto(this.url);
    }

    async assertUserIsNavigatedOnIframePage(){
        await expect(this.iframeHeading).toBeVisible();
    }

    async enterTextInIframeEditor(text: string){
        await this.iframeEditor.waitFor({ state: "visible" , timeout: 20000});
        await this.iframeEditor.evaluate(el => {
            el.setAttribute('contenteditable', 'true');
        });
        await this.iframeEditor.clear();
        await this.iframeEditor.fill(text);
    }

    async assertEnteredTextIsDisplayed(text: string){
        await expect(this.iframeEditor).toHaveText(text);
    }



}