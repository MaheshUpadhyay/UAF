import BaseElement from "../../engine/core/BaseElement.js";

export default class WebButton extends BaseElement {
    constructor(page){
        super(page);
    }

    async clickButton(locator) {
        await this.wait(locator);
        await this.click(locator);
    }
}