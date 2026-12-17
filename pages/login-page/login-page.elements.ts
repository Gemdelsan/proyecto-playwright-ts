import { Page, Locator } from "@playwright/test"

export class LoginPageElements {

    private page: Page

    textboxes: {
        username: Locator
        password: Locator
    }

    buttons: {
        login: Locator
    }

    constructor(page: Page) {
        this.page = page

        this.textboxes = {
            username: this.page.locator('[data-test="username"]'),
            password: this.page.locator('[data-test="password"]')
        }

        this.buttons = {
            login: this.page.locator('#login-button')
        }
    }
}