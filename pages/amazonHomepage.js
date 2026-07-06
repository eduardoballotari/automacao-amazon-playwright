const { expect } = require('@playwright/test');

class AmazonHomePage {
    constructor(page) {
        this.page = page; 
        
        this.ObjectsPage = {
            "url": "https://www.amazon.com.br/",
            "SearchField": '[id="twotabsearchtextbox"]',
            "SearchButton": '[id="nav-search-submit-button"]',
            "ProductTarget": "Copa do Mundo 2026 Álbum de Figurinhas Capa Dura FIFA WORLD CUP 2026™ | CAPA DURA",
            "boxResults": '[data-component-type="s-search-result"]',
            "TitleResult": 'h2'
        };
    }

    async navigateTo() { 
        await this.page.goto(this.ObjectsPage.url);
    }

    async searchProduct(productName) {
        const searchField = this.page.locator(this.ObjectsPage.SearchField);
        await expect(searchField).toBeVisible();
        await searchField.fill(productName); 
        
        const searchButton = this.page.locator(this.ObjectsPage.SearchButton);
        await searchButton.click();
    }

    async validateHomePage() {
        await expect(this.page).toHaveURL(this.ObjectsPage.url);
    }

    async validateSearchProduct(productName) {
        await this.searchProduct(productName);
        
        const firstResultTitle = this.page.locator(this.ObjectsPage.boxResults)
                                          .first()
                                          .locator(this.ObjectsPage.TitleResult);
        
        await expect(firstResultTitle).toContainText(productName);
    }

    async clickBoxResultAfterSearch(productName) {
        await this.validateSearchProduct(productName);
        
        const firstResultTitle = this.page.locator(this.ObjectsPage.boxResults)
                                          .first()
                                          .locator(this.ObjectsPage.TitleResult);
        await firstResultTitle.click();
    }
}

module.exports = { AmazonHomePage: AmazonHomePage };