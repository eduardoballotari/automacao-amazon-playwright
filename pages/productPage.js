const { expect } = require('@playwright/test');

class ProductPage {
    constructor(page) {
        this.page = page;
        
        this.ObjectsPage = {
            "ProductTitle": '[id="productTitle"]',
            "ProductDesc": '[id="bookDescription_feature_div"]',
            "ProductValue": '[id="price"]',
            "addCartButton": '[id="addToCart_feature_div"]',
            "BuyNow": '[id="buyNow"]',
        };
    }

    async clickAddCart() {
        await this.page.locator(this.ObjectsPage.addCartButton).first().click();
    }

    async validateProductPage(ProductName, ProductDesc) {
        const elementName = this.page.locator(this.ObjectsPage.ProductTitle);
        const elementDesc = this.page.locator(this.ObjectsPage.ProductDesc);
        const addCartButton = this.page.locator(this.ObjectsPage.addCartButton).first();
        const buyNow = this.page.locator(this.ObjectsPage.BuyNow);

        await expect(elementName).toBeVisible();
        await expect(elementName).toHaveText(ProductName);
        await expect(elementDesc).toContainText(ProductDesc);
        await expect(addCartButton).toContainText("Adicionar ao carrinho");
        await expect(buyNow).toContainText(" Comprar agora ");
    }
}

module.exports = { ProductPage: ProductPage };