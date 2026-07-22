/*
Locators
Actions
*/
import WebTextBox from "../../../commonComponents/uiComponents/WebTextBox.js";
import WebButton from "../../../commonComponents/uiComponents/WebButton.js";

export default class RegistrationPage {
    constructor(page) {
        this.page = page;
        this.txtBox = new WebTextBox(page);
        this.btn = new WebButton(page);
    }

    locators = {
        userName: "input[name='name']",
        password: "input[name='password']",
        confirmPassword: "input[name='confirmpassword']",
        login: "a",
        submutBtn: "input[type='submit']"
    }

    async enterUserName(name){
        await this.txtBox.enterText(this.locators.userName, name);
    }

    async enterPassword(pass){
        await this.txtBox.enterText(this.locators.password, pass);
    }

    async enterConfirmPassword(confPass){
        await this.txtBox.enterText(this.locators.confirmPassword, confPass);
    }

    async clickLogin(){
        await this.btn.clickButton(this.locators.login);
    }
}
