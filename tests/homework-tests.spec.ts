import { test, expect } from '@playwright/test';
import { AlertsPage } from '../pages/theInternetHerokuApp/AlertsPage';
import { iFramePage } from '../pages/theInternetHerokuApp/iFramePage';

test.describe('Homework Tests', async()=>{
    test('Verifying if the displayed result message is correct after accepting the confirm dialog', async ({page})=>{
        const alertPage = new AlertsPage(page);
        alertPage.goto();
        alertPage.clickAlertConfirmButton();
        const dialogPromise = page.waitForEvent('dialog');
        const dialog = await dialogPromise;
        await alertPage.assertDialogType(dialog, 'confirm');
        await alertPage.assertDialogMessage(dialog, 'I am a JS Confirm');
        await dialog.accept();
        await alertPage.assertResult('You clicked: Ok');
    });

    test('Verifying if the displayed result message is correct after dismissing the confirm dialog', async ({page})=>{
        const alertPage = new AlertsPage(page);
        alertPage.goto();
        alertPage.clickAlertConfirmButton();
        const dialogPromise = page.waitForEvent('dialog');
        const dialog = await dialogPromise;
        await alertPage.assertDialogType(dialog, 'confirm');
        await alertPage.assertDialogMessage(dialog, 'I am a JS Confirm');
        await dialog.dismiss();
        await alertPage.assertResult('You clicked: Cancel');
    });

    test('Verifying if the displayed result message is correct after entering text in the prompt dialog and accepting it', async ({page})=>{
        const alertPage = new AlertsPage(page);
        const prompt = "Gjorgjija's Test";
        alertPage.goto();
        alertPage.clickAlertPromptButton();
        const dialogPromise = page.waitForEvent('dialog');
        const dialog = await dialogPromise;
        await alertPage.assertDialogType(dialog, 'prompt');
        await alertPage.assertDialogMessage(dialog, 'I am a JS prompt');
        await dialog.accept(prompt);
        await alertPage.assertResult("You entered: " + prompt);
    });

    test('Verifying if text is displayed inside an iframe after enteing text inside an iframe', async({ page })=>{
        const iframePage = new iFramePage(page);
        const text = "We are playing with iFrames hehe!";
        await iframePage.goto();
        await iframePage.assertUserIsNavigatedOnIframePage();
        await iframePage.enterTextInIframeEditor(text);
        await iframePage.assertEnteredTextIsDisplayed(text);
    })
});

