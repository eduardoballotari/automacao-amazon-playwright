const { expect } = require('@playwright/test');

class CartPage {
    constructor(page) {
        this.page = page;
        
        this.ObjectsPage = {
            "CarTitle": '[id="NATC_SMART_WAGON_CONF_MSG_SUCCESS"]',
            "closeBuy": '[id="sc-buy-box-ptc-button"] [class="sc-with-multicart"]',
            "goToCart": '[data-csa-c-content-id="sw-gtc_CONTENT"]',
            "ProductTitle": '[data-a-max-rows="2"] [class="a-truncate-full a-offscreen"]',
        };
    }

    async clickGotoCart() {
        await this.page.locator(this.ObjectsPage.goToCart).click();
    }
    
    async validateFirstCart() {
        const cartTitle = this.page.locator(this.ObjectsPage.CarTitle);
        const closeBuy = this.page.locator(this.ObjectsPage.closeBuy);
        const goToCart = this.page.locator(this.ObjectsPage.goToCart);
        
        await expect(cartTitle).toContainText("Adicionado ao carrinho");
        await expect(closeBuy).toContainText("Finalizar carrinho da Amazon");
        await expect(goToCart).toContainText("Ir para o carrinho");
    }

    async validateSecondCart(ProductName) {
        await this.clickGotoCart();
        const productTitle = this.page.locator(this.ObjectsPage.ProductTitle).first();
        
        await expect(productTitle).toContainText(ProductName);
    }
}

module.exports = { CartPage: CartPage };