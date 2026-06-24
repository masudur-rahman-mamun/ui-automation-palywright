import { BasePage } from "./basePage";

 export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.userNameInput = this.page.getByRole("textbox", { name: "userName" });
    this.passwordInput = this.page.getByRole("textbox", { name: "password" });
    this.fullnameErrorMessage = this.page.getByText("Full Name is required");
    this.emailErrorMessage = this.page.getByText("Please enter a valid email address");
    this.passwordErrorMessage = this.page.getByText("Password is required");
  }


  async enterUserName(userName) {
    await this.userNameInput.fill(userName); 
  }

  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  async login(userName, password) {
    await this.enterUserName(userName); 
    await this.enterPassword(password);
    await this.clickButton("Login");
  }
}