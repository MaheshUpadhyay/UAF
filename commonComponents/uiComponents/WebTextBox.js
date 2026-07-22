import BaseElement from "../../engine/core/BaseElement.js";

export default class WebTextBox extends BaseElement {
    constructor(page) {
        super(page);
    }

    async enterText(locator, value) {
        await this.wait(locator);
        await this.fill(locator,value);
    }

    async clearText(locator) {
        await this.wait(locator);
        await this.fill(locator,"");
    }
}