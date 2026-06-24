// import { BasePage } from "./basePage";

// export class InventoryPage extends BasePage {
//   constructor(page) {
//     super(page);

//     this.menuBtn = page.locator("#react-burger-menu-btn");
//     this.resetBtn = page.locator("#reset_sidebar_link");
//     this.logoutBtn = page.locator("#logout_sidebar_link");
//     this.cart = page.locator(".shopping_cart_link");
//     this.filter = page.locator(".product_sort_container");
//   }

//   async resetAppState() {
//     await this.click(this.menuBtn);
//     await this.page.waitForTimeout(1000);
//     await this.click(this.resetBtn);
//   }

//   async logout() {
//     await this.click(this.menuBtn);
//     await this.page.waitForTimeout(1000);
//     await this.click(this.logoutBtn);
//   }

//   async addProduct(index) {
//     await this.page.locator(".inventory_item button").nth(index).click();
//   }

//   async goCart() {
//     await this.click(this.cart);
//   }

//   async sortZA() {
//     await this.filter.selectOption("za");
//   }
// }