import { Page } from "@playwright/test";

export class CommonPageElements {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    get leftMenu() {
        return {
            AllItems: this.page.locator('#iinventory_sidebar_link'),
            About: this.page.locator('#about_sidebar_link'),
            Logout: this.page.locator('#logout_sidebar_link'),
            ResetAppState: this.page.locator('#reset_sidebar_link')
        };
    }

    get buttons() {
        return {
            openMenu: this.page.locator('.bm-burger-button button')
        };
    }
}