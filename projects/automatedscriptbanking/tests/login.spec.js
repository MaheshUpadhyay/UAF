/*
Test Cases

DOM - Document Object Model - Runtime HTML
Tags & attributes combination

POM - Page Object Model - Design Pattern
    Every page/feature has its own page action file, locator file and test file
*/
const {test, expect} = require('@playwright/test');
import LoginPage from '../pages/login.js';
import JsonReader from '../../../engine/dataSource/jsonReader.js';

test ('Basic Registration Page', async({page}) => {
    const reg = new LoginPage(page);
    const data = JsonReader.getData("./testData/qa/qa.json");
    await page.goto(data.url);
    await reg.enterUserName(data.username);
    await reg.enterPassword(data.password);
    await reg.enterSecurityCode(data.securityCode);
    await page.waitForTimeout(5000);
    await reg.clickLogin();
    await page.waitForTimeout(5000);
});