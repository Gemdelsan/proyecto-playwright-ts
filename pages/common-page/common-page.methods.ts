import { Page } from "@playwright/test"
import { CommonPageElements } from "./common-page.elements"

export class CommonPageMethods {

    private page: Page
    private commonPageElements: CommonPageElements

    constructor(page: Page) {
        this.page = page
        this.commonPageElements = new CommonPageElements(page)
    }

    async navigateToTheApplication() {
        await this.page.goto('https://www.saucedemo.com/')
    }

    async openMenu() {
        await this.commonPageElements.buttons.openMenu.click()
    }

    async clickOnAllItemsOption() {
        await this.commonPageElements.leftMenu.AllItems.click()
    }

    async clickOnAboutOption() {
        await this.commonPageElements.leftMenu.About.click()
    }

    async clickOnLogoutOption() {
        await this.commonPageElements.leftMenu.Logout.click()
    }

    async clickOnResetAppStateOption() {
        await this.commonPageElements.leftMenu.ResetAppState.click()
    }
}