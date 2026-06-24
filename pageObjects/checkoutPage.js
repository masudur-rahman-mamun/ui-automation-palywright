// import { BasePage } from "./basePage";

// export class CheckoutPage extends BasePage {
//   constructor(page) {
//     super(page);

//     this.checkoutBtn = page.locator("#checkout");
//     this.firstName = page.locator("#first-name");
//     this.lastName = page.locator("#last-name");
//     this.postal = page.locator("#postal-code");
//     this.continueBtn = page.locator("#continue");
//     this.finishBtn = page.locator("#finish");
//     this.successMsg = page.locator(".complete-header");
//   }

//   async checkout() {
//     await this.click(this.checkoutBtn);
//     await this.fill(this.firstName, "Masud");
//     await this.fill(this.lastName, "Rahman");
//     await this.fill(this.postal, "1000");
//     await this.click(this.continueBtn);
//   }

//   async finishOrder() {
//     await this.click(this.finishBtn);
//   }
// }