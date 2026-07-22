/*
Locators
Actions
*/
import WebTextBox from "../../../commonComponents/uiComponents/WebTextBox.js";
import WebButton from "../../../commonComponents/uiComponents/WebButton.js";

export default class LoginPage {
    constructor(page) {
        this.page = page;
        this.txtBox = new WebTextBox(page);
        this.btn = new WebButton(page);
    }

    locators = {
        userName: "input[id='custUser']",
        password: "input[id='custPass']",
        securityCode: "input[id='securityabc']",
        loginBtn: "button[class='login-btn']"
    }

    async enterUserName(name){
        await this.txtBox.enterText(this.locators.userName, name);
    }

    async enterPassword(pass){
        await this.txtBox.enterText(this.locators.password, pass);
    }

    async enterSecurityCode(code){
        await this.txtBox.enterText(this.locators.securityCode, code);
    }

    async clickLogin(){
        await this.btn.clickButton(this.locators.loginBtn);
    }
}
