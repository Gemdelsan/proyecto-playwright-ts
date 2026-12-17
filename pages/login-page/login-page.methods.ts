import { Page } from '@playwright/test'
import { LoginPageElements } from "./login-page.elements"

export class LoginPageMethods {

    private loginPageElements: LoginPageElements
    private page: Page

    constructor(page: Page) {
        this.loginPageElements = new LoginPageElements(page)
        this.page = page
    }

    async insertUsername(username: string) {
        await this.loginPageElements.textboxes.username.fill(username)
    }

    async insertPassword(password: string) {
        await this.loginPageElements.textboxes.password.fill(password)
    }

    async clickOnLoginButton() {
        await this.loginPageElements.buttons.login.click()
    }
}