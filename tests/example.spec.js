const { test } = require('@playwright/test');

const { AmazonHomePage } = require('../pages/amazonHomepage.js');
const { ProductPage } = require('../pages/productPage.js');
const { CartPage } = require('../pages/cartPage.js');

test.describe('Fluxo de Compra na Amazon', () => {
  let homePage;
  let productPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    homePage = new AmazonHomePage(page);
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
  });

  test('Successfully Search for Product on Amazon', async () => {
    const productTarget = homePage.ObjectsPage.ProductTarget;

    await test.step('Navigate to the main screen of amazon.com', async () => {
      await homePage.navigateTo();
    });

    await test.step('Main screen of Amazon is displayed', async () => {
      await homePage.validateHomePage();
    });
    
    await test.step(`Search and validate the product ${productTarget}`, async () => {
      await homePage.validateSearchProduct(productTarget);
    });
  });

  test('Successfully Add Product to Cart', async () => {
    const productTarget = homePage.ObjectsPage.ProductTarget;

    await test.step('Navigate to the main screen of amazon.com', async () => {
      await homePage.navigateTo();
    });

    await test.step('Main screen of Amazon is displayed', async () => {
      await homePage.validateHomePage();
    });
    
    await test.step(`Access the ${productTarget} product page.`, async () => {
      await homePage.clickBoxResultAfterSearch(productTarget);
    });

    await test.step(`Validate the product page.`, async () => {
      const descProduct = "As emoções do maior espetáculo esportivo do mundo eternizadas no maior álbum de figurinhas de todos os tempos! Uma coleção completa, com todas as seleções classificadas, cromos especiais e todos os detalhes para você acompanhar de pertinho a disputa pela taça da FIFA World Cup 2026™! O álbum tem 980 cromos, sendo 68 deles especiais, e contempla as 48 seleções que participam do Mundial de 2026, que acontece entre junho e julho no México, nos Estados Unidos e no Canadá.";
      
      await productPage.validateProductPage(productTarget, descProduct);
      await productPage.clickAddCart();
    });
    
    await test.step(`Validate the product in the cart.`, async () => {
      await cartPage.validateFirstCart();
      await cartPage.validateSecondCart(productTarget);
    });
  });
});