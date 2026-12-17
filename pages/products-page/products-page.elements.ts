import { Page } from "@playwright/test";

export class ProductsPageElements {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    get icons() {
        return {
            cart: this.page.locator('#shopping_cart_container svg'),
        };
    }

    get buttons() {
        return {
            addCart: (productName: string) => {
                return this.page.locator(`//div[normalize-space(.)="${productName}"]//ancestor::div[@class="inventory_item"]//button`);
            }
            
        };
    }
}